/**
 * ═══════════════════════════════════════════════════════════════════════════
 * CRYSTAL_PLOTTER.JS - 3D Visualization Engine
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * Handles:
 * - 3D rendering with Three.js
 * - Orbit point visualization
 * - Symmetry element display (axes, planes, inversion center)
 * - Interactive camera controls
 * - Deterministic camera initialization
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import {
    COLORS,
    OPACITY,
    CAMERA,
    SYMMETRY_STYLES,
    AXIS_LENGTH_SCALE,
    MIRROR_PLANE_SCALE,
    POINT_RADIUS_SCALE,
} from './constants.js';

import {
    calculateBoundingBox,
    extractSymmetryElements,
    normalize,
    magnitude,
} from './symmetry_engine.js';

// ═══════════════════════════════════════════════════════════════════════════
// CRYSTAL PLOTTER CLASS
// ═══════════════════════════════════════════════════════════════════════════

export class CrystalPlotter {
    constructor(containerElement, onSymmetryHover = null) {
        this.container = containerElement;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.animationId = null;

        // Groups for organizing objects
        this.orbitGroup = null;
        this.symmetryGroup = null;
        this.helperGroup = null;

        // Current state
        this.currentOrbitResult = null;
        this.showAxes = true;
        this.showMirrors = true;
        this.showBoundingBox = true;

        // Raycasting for hover detection
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.hoveredObject = null;
        this.onSymmetryHover = onSymmetryHover;

        this.init();
    }

    /**
     * Initialize the Three.js scene
     */
    init() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(COLORS.BACKGROUND);

        // Create camera with fixed position (DETERMINISTIC)
        const aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(
            CAMERA.FOV,
            aspect,
            CAMERA.NEAR,
            CAMERA.FAR
        );
        this.resetCamera();

        // Create renderer
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.container.appendChild(this.renderer.domElement);

        // Create orbit controls (user interaction)
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.target.set(0, 0, 0);

        // Create object groups
        this.orbitGroup = new THREE.Group();
        this.symmetryGroup = new THREE.Group();
        this.helperGroup = new THREE.Group();

        this.scene.add(this.orbitGroup);
        this.scene.add(this.symmetryGroup);
        this.scene.add(this.helperGroup);

        // Add lighting
        this.addLighting();

        // Add reference elements
        this.addReferenceElements();

        // Handle resize
        window.addEventListener('resize', () => this.onResize());

        // Handle mouse move for hover detection
        this.container.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.container.addEventListener('mouseleave', () => this.onMouseLeave());

        // Start render loop
        this.animate();
    }

    /**
     * Handle mouse move for hover detection
     */
    onMouseMove(event) {
        const rect = this.container.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        // Raycast against symmetry elements
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.symmetryGroup.children, true);

        if (intersects.length > 0) {
            const intersected = intersects[0].object;

            // Find the parent with userData if this is a child mesh
            let target = intersected;
            while (target && !target.userData?.type && target.parent) {
                target = target.parent;
            }

            if (target?.userData?.type && target !== this.hoveredObject) {
                this.hoveredObject = target;

                if (this.onSymmetryHover) {
                    this.onSymmetryHover({
                        type: target.userData.type,
                        order: target.userData.order,
                        x: event.clientX,
                        y: event.clientY
                    });
                }
            }
        } else if (this.hoveredObject) {
            this.hoveredObject = null;
            if (this.onSymmetryHover) {
                this.onSymmetryHover(null);
            }
        }
    }

    /**
     * Handle mouse leave
     */
    onMouseLeave() {
        this.hoveredObject = null;
        if (this.onSymmetryHover) {
            this.onSymmetryHover(null);
        }
    }

    /**
     * Reset camera to fixed deterministic position
     */
    resetCamera() {
        this.camera.position.set(...CAMERA.POSITION);
        this.camera.up.set(...CAMERA.UP_VECTOR);
        this.camera.lookAt(new THREE.Vector3(...CAMERA.FOCAL_POINT));
        if (this.controls) {
            this.controls.target.set(...CAMERA.FOCAL_POINT);
            this.controls.update();
        }
    }

    /**
     * Add scene lighting
     */
    addLighting() {
        // Ambient light for overall visibility
        const ambient = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambient);

        // Directional light for depth perception
        const directional = new THREE.DirectionalLight(0xffffff, 0.8);
        directional.position.set(10, 10, 10);
        this.scene.add(directional);

        // Additional fill light
        const fill = new THREE.DirectionalLight(0xffffff, 0.4);
        fill.position.set(-5, -5, 5);
        this.scene.add(fill);
    }

    /**
     * Add reference elements (origin, axes, grid)
     */
    addReferenceElements() {
        // Origin marker
        const originGeometry = new THREE.SphereGeometry(0.1, 16, 16);
        const originMaterial = new THREE.MeshBasicMaterial({ color: COLORS.ORIGIN });
        const origin = new THREE.Mesh(originGeometry, originMaterial);
        this.helperGroup.add(origin);

        // Coordinate axes
        this.addCoordinateAxes();

        // Grid helper
        const gridHelper = new THREE.GridHelper(10, 10, COLORS.GRID, COLORS.GRID);
        gridHelper.material.opacity = OPACITY.GRID;
        gridHelper.material.transparent = true;
        gridHelper.rotation.x = Math.PI / 2; // XY plane
        this.helperGroup.add(gridHelper);
    }

    /**
     * Add coordinate axes (a, b, c)
     */
    addCoordinateAxes() {
        const axisLength = 5;

        // X axis (a) - Red
        const xAxis = this.createAxis([0, 0, 0], [axisLength, 0, 0], COLORS.AXIS_X);
        this.helperGroup.add(xAxis);
        this.addAxisLabel('a', [axisLength + 0.3, 0, 0], '#ff3b30');

        // Y axis (b) - Green
        const yAxis = this.createAxis([0, 0, 0], [0, axisLength, 0], COLORS.AXIS_Y);
        this.helperGroup.add(yAxis);
        this.addAxisLabel('b', [0, axisLength + 0.3, 0], '#34c759');

        // Z axis (c) - Blue
        const zAxis = this.createAxis([0, 0, 0], [0, 0, axisLength], COLORS.AXIS_Z);
        this.helperGroup.add(zAxis);
        this.addAxisLabel('c', [0, 0, axisLength + 0.3], '#007aff');
    }

    /**
     * Create a line representing an axis
     */
    createAxis(start, end, color) {
        const geometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(...start),
            new THREE.Vector3(...end)
        ]);
        const material = new THREE.LineBasicMaterial({ color: color, linewidth: 2 });
        return new THREE.Line(geometry, material);
    }

    /**
     * Add text label for axis (using sprite)
     */
    addAxisLabel(text, position, color) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 64;
        canvas.height = 64;

        context.fillStyle = color;
        context.font = 'bold 48px Inter, sans-serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(text, 32, 32);

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({ map: texture });
        const sprite = new THREE.Sprite(material);
        sprite.position.set(...position);
        sprite.scale.set(0.5, 0.5, 0.5);

        this.helperGroup.add(sprite);
    }

    // ═════════════════════════════════════════════════════════════════════════
    // ORBIT VISUALIZATION
    // ═════════════════════════════════════════════════════════════════════════

    /**
     * Visualize an orbit result
     * @param {Object} orbitResult - Result from generateOrbit()
     */
    visualizeOrbit(orbitResult) {
        this.currentOrbitResult = orbitResult;

        // Clear previous visualization
        this.clearOrbit();
        this.clearSymmetry();

        if (!orbitResult || !orbitResult.points || orbitResult.points.length === 0) {
            console.warn('No orbit points to visualize');
            return;
        }

        const points = orbitResult.points;
        const bbox = calculateBoundingBox(points);

        // Calculate sizes based on bounding box
        const pointRadius = Math.max(0.08, bbox.diagonal * POINT_RADIUS_SCALE);

        // Add input vector (red star)
        this.addInputVector(orbitResult.inputVector, pointRadius * 1.5);

        // Add orbit points (blue spheres)
        for (let i = 0; i < points.length; i++) {
            this.addOrbitPoint(points[i], pointRadius, i);
        }

        // Add convex hull (transparent)
        if (points.length >= 4) {
            this.addConvexHull(points);
        }

        // Add symmetry elements
        if (orbitResult.pointGroup) {
            this.visualizeSymmetryElements(orbitResult.pointGroup, bbox);
        }

        // Add bounding box
        if (this.showBoundingBox) {
            this.addBoundingBoxHelper(bbox);
        }
    }

    /**
     * Add the input vector marker (red star)
     */
    addInputVector(position, size) {
        // Create star shape using octahedron
        const geometry = new THREE.OctahedronGeometry(size);
        const material = new THREE.MeshPhongMaterial({
            color: COLORS.INPUT_VECTOR,
            emissive: COLORS.INPUT_VECTOR,
            emissiveIntensity: 0.3,
            shininess: 100,
        });
        const star = new THREE.Mesh(geometry, material);
        star.position.set(...position);
        star.userData = { type: 'inputVector', position: position };

        this.orbitGroup.add(star);
    }

    /**
     * Add an orbit point (blue sphere)
     */
    addOrbitPoint(position, radius, index) {
        const geometry = new THREE.SphereGeometry(radius, SYMMETRY_STYLES.POINT_SEGMENTS, SYMMETRY_STYLES.POINT_SEGMENTS);
        const material = new THREE.MeshPhongMaterial({
            color: COLORS.ORBIT_POINTS,
            shininess: 50,
        });
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(...position);
        sphere.userData = { type: 'orbitPoint', index: index, position: position };

        this.orbitGroup.add(sphere);
    }

    /**
     * Add convex hull visualization
     */
    addConvexHull(points) {
        try {
            // Create convex geometry from points
            const vectors = points.map(p => new THREE.Vector3(...p));
            const geometry = new ConvexGeometry(vectors);

            // Wireframe material
            const material = new THREE.MeshBasicMaterial({
                color: COLORS.ORBIT_POINTS,
                transparent: true,
                opacity: 0.1,
                side: THREE.DoubleSide,
            });

            const mesh = new THREE.Mesh(geometry, material);
            this.orbitGroup.add(mesh);

            // Add wireframe edges
            const edgesGeometry = new THREE.EdgesGeometry(geometry);
            const edgesMaterial = new THREE.LineBasicMaterial({
                color: COLORS.ORBIT_POINTS,
                transparent: true,
                opacity: 0.3,
            });
            const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);
            this.orbitGroup.add(edges);
        } catch (e) {
            // ConvexGeometry might not be available or points are coplanar
            console.log('Could not create convex hull:', e.message);
        }
    }

    /**
     * Add bounding box helper
     */
    addBoundingBoxHelper(bbox) {
        const size = new THREE.Vector3(...bbox.size);
        const center = new THREE.Vector3(...bbox.center);

        const geometry = new THREE.BoxGeometry(size.x, size.y, size.z);
        const edges = new THREE.EdgesGeometry(geometry);
        const material = new THREE.LineBasicMaterial({
            color: COLORS.BOUNDING_BOX,
            transparent: true,
            opacity: OPACITY.BOUNDING_BOX,
        });

        const box = new THREE.LineSegments(edges, material);
        box.position.copy(center);

        this.orbitGroup.add(box);
    }

    // ═════════════════════════════════════════════════════════════════════════
    // SYMMETRY ELEMENT VISUALIZATION
    // ═════════════════════════════════════════════════════════════════════════

    /**
     * Visualize symmetry elements for a point group
     */
    visualizeSymmetryElements(pointGroupSymbol, bbox) {
        const elements = extractSymmetryElements(pointGroupSymbol);
        if (!elements) return;

        const axisLength = Math.max(5, bbox.diagonal * AXIS_LENGTH_SCALE);
        const planeSize = Math.max(4, bbox.diagonal * MIRROR_PLANE_SCALE);

        // Add rotation axes
        if (this.showAxes) {
            for (const rotation of elements.rotations) {
                if (rotation.axis) {
                    this.addRotationAxis(rotation.axis, axisLength, rotation.order, false);
                }
            }

            // Add rotoinversion axes (dashed)
            for (const rotoinv of elements.rotoinversions) {
                if (rotoinv.axis) {
                    this.addRotationAxis(rotoinv.axis, axisLength, rotoinv.order, true);
                }
            }
        }

        // Add mirror planes
        if (this.showMirrors) {
            for (const mirror of elements.mirrors) {
                if (mirror.normal) {
                    this.addMirrorPlane(mirror.normal, planeSize);
                }
            }
        }

        // Add inversion center
        if (elements.inversion) {
            this.addInversionCenter();
        }
    }

    /**
     * Add a rotation axis visualization
     */
    addRotationAxis(axis, length, order, isDashed) {
        const normalizedAxis = normalize(axis);
        const halfLength = length / 2;

        const start = new THREE.Vector3(
            -normalizedAxis[0] * halfLength,
            -normalizedAxis[1] * halfLength,
            -normalizedAxis[2] * halfLength
        );
        const end = new THREE.Vector3(
            normalizedAxis[0] * halfLength,
            normalizedAxis[1] * halfLength,
            normalizedAxis[2] * halfLength
        );

        if (isDashed) {
            // Dashed line for rotoinversion
            const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
            const material = new THREE.LineDashedMaterial({
                color: COLORS.ROTOINVERSION_AXIS,
                linewidth: SYMMETRY_STYLES.AXIS_THICKNESS,
                dashSize: 0.2,
                gapSize: 0.1,
            });
            const line = new THREE.Line(geometry, material);
            line.computeLineDistances();
            line.userData = { type: 'rotoinversionAxis', order: order };
            this.symmetryGroup.add(line);
        } else {
            // Solid line for proper rotation
            // Use cylinder for better visibility
            const direction = new THREE.Vector3().subVectors(end, start);
            const arrow = new THREE.ArrowHelper(
                direction.normalize(),
                start,
                length,
                COLORS.ROTATION_AXIS,
                0.3,
                0.15
            );
            arrow.userData = { type: 'rotationAxis', order: order };
            this.symmetryGroup.add(arrow);
        }

        // Add fold number label
        this.addAxisFoldLabel(order, end, isDashed);
    }

    /**
     * Add fold number label for rotation axis
     */
    addAxisFoldLabel(order, position, isRotoinversion) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 64;
        canvas.height = 64;

        const symbol = isRotoinversion ? `-${order}` : `${order}`;

        context.fillStyle = '#ffffff';
        context.font = 'bold 32px Inter, sans-serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(symbol, 32, 32);

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({ map: texture });
        const sprite = new THREE.Sprite(material);
        sprite.position.copy(position);
        sprite.position.multiplyScalar(1.1);
        sprite.scale.set(0.4, 0.4, 0.4);

        this.symmetryGroup.add(sprite);
    }

    /**
     * Add a mirror plane visualization
     */
    addMirrorPlane(normal, size) {
        const normalizedNormal = normalize(normal);

        // Create plane geometry
        const geometry = new THREE.PlaneGeometry(size, size);
        const material = new THREE.MeshBasicMaterial({
            color: COLORS.MIRROR_PLANE,
            transparent: true,
            opacity: OPACITY.MIRROR_PLANE,
            side: THREE.DoubleSide,
        });

        const plane = new THREE.Mesh(geometry, material);

        // Orient plane to be perpendicular to normal
        const quaternion = new THREE.Quaternion();
        quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(...normalizedNormal)
        );
        plane.quaternion.copy(quaternion);

        plane.userData = { type: 'mirrorPlane', normal: normalizedNormal };
        this.symmetryGroup.add(plane);

        // Add wireframe outline
        const edgesGeometry = new THREE.EdgesGeometry(geometry);
        const edgesMaterial = new THREE.LineBasicMaterial({
            color: COLORS.MIRROR_PLANE,
            linewidth: 1,
        });
        const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);
        edges.quaternion.copy(quaternion);
        this.symmetryGroup.add(edges);
    }

    /**
     * Add inversion center visualization
     */
    addInversionCenter() {
        // Create a small yellow sphere at origin
        const geometry = new THREE.SphereGeometry(0.15, 16, 16);
        const material = new THREE.MeshPhongMaterial({
            color: COLORS.INVERSION_CENTER,
            emissive: COLORS.INVERSION_CENTER,
            emissiveIntensity: 0.3,
        });
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(0, 0, 0);
        sphere.userData = { type: 'inversionCenter' };

        this.symmetryGroup.add(sphere);
    }

    // ═════════════════════════════════════════════════════════════════════════
    // CLEANUP & UTILITIES
    // ═════════════════════════════════════════════════════════════════════════

    /**
     * Clear orbit visualization
     */
    clearOrbit() {
        while (this.orbitGroup.children.length > 0) {
            const child = this.orbitGroup.children[0];
            this.disposeObject(child);
            this.orbitGroup.remove(child);
        }
    }

    /**
     * Clear symmetry elements
     */
    clearSymmetry() {
        while (this.symmetryGroup.children.length > 0) {
            const child = this.symmetryGroup.children[0];
            this.disposeObject(child);
            this.symmetryGroup.remove(child);
        }
    }

    /**
     * Dispose of Three.js object (memory cleanup)
     */
    disposeObject(object) {
        if (object.geometry) {
            object.geometry.dispose();
        }
        if (object.material) {
            if (Array.isArray(object.material)) {
                object.material.forEach(m => m.dispose());
            } else {
                object.material.dispose();
            }
        }
        if (object.children) {
            object.children.forEach(child => this.disposeObject(child));
        }
    }

    /**
     * Toggle symmetry axes visibility
     */
    toggleAxes(show) {
        this.showAxes = show;
        if (this.currentOrbitResult) {
            this.clearSymmetry();
            const bbox = calculateBoundingBox(this.currentOrbitResult.points);
            this.visualizeSymmetryElements(this.currentOrbitResult.pointGroup, bbox);
        }
    }

    /**
     * Toggle mirror planes visibility
     */
    toggleMirrors(show) {
        this.showMirrors = show;
        if (this.currentOrbitResult) {
            this.clearSymmetry();
            const bbox = calculateBoundingBox(this.currentOrbitResult.points);
            this.visualizeSymmetryElements(this.currentOrbitResult.pointGroup, bbox);
        }
    }

    /**
     * Handle window resize
     */
    onResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    /**
     * Animation loop
     */
    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    /**
     * Cleanup when component is destroyed
     */
    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }

        this.clearOrbit();
        this.clearSymmetry();

        while (this.helperGroup.children.length > 0) {
            const child = this.helperGroup.children[0];
            this.disposeObject(child);
            this.helperGroup.remove(child);
        }

        this.renderer.dispose();
        this.container.removeChild(this.renderer.domElement);
    }

    /**
     * Export current view as image
     */
    exportImage() {
        return this.renderer.domElement.toDataURL('image/png');
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// CONVEX GEOMETRY HELPER (for convex hull)
// ═══════════════════════════════════════════════════════════════════════════

// Simple ConvexGeometry implementation (standalone, not attached to THREE)
class ConvexGeometry extends THREE.BufferGeometry {
    constructor(points) {
        super();

        if (points.length < 4) {
            console.warn('ConvexGeometry requires at least 4 points');
            return;
        }

        const vertices = [];
        const indices = [];

        // Simple convex hull using gift wrapping concept
        // For visualization purposes, we'll create a simplified mesh

        // Find centroid
        const centroid = new THREE.Vector3();
        for (const p of points) {
            centroid.add(p);
        }
        centroid.divideScalar(points.length);

        // Create triangles from centroid to each pair of adjacent points
        // This is a simplified approach - full convex hull is more complex
        for (let i = 0; i < points.length; i++) {
            const p = points[i];
            vertices.push(p.x, p.y, p.z);
        }

        // Create faces (simplified - connects consecutive points)
        for (let i = 0; i < points.length - 2; i++) {
            indices.push(0, i + 1, i + 2);
        }

        this.setIndex(indices);
        this.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        this.computeVertexNormals();
    }
}

