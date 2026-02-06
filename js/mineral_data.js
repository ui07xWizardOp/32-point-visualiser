/**
 * ═══════════════════════════════════════════════════════════════════════════
 * MINERAL_DATA.JS - Mineralogical Examples Database
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Detailed mineral examples for each of the 32 crystallographic point groups.
 * Images are sourced from Wikimedia Commons.
 */

export const MINERAL_DATA = {
    // ═════════════════════════════════════════════════════════════════════════
    // TRICLINIC
    // ═════════════════════════════════════════════════════════════════════════
    '1': [
        {
            name: 'Axinite',
            formula: '(Ca,Fe,Mn)3Al2(BO3)(Si4O12)(OH)',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Axinite_-(Mn)_-_Pachapaqui_District%2C_Bolognesi_Province%2C_Ancash_Department%2C_Peru.jpg/640px-Axinite_-(Mn)_-_Pachapaqui_District%2C_Bolognesi_Province%2C_Ancash_Department%2C_Peru.jpg',
            description: 'Axinite commonly forms thin, sharp-edged crystals (axe-head shape) typical of the triclinic system with no symmetry.',
            credit: 'Wikimedia Commons'
        },
        {
            name: 'Kaolinite',
            formula: 'Al2Si2O5(OH)4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Kaolinite_from_Twindy_Creek_Quarry.jpg/640px-Kaolinite_from_Twindy_Creek_Quarry.jpg',
            description: 'A common clay mineral that crystallizes in the lowest symmetry class.',
            credit: 'Wikimedia Commons'
        }
    ],
    '-1': [
        {
            name: 'Albite (Plagioclase)',
            formula: 'NaAlSi3O8',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Albite_-_Crete_Heureux%2C_Isere%2C_France.jpg/640px-Albite_-_Crete_Heureux%2C_Isere%2C_France.jpg',
            description: 'Plagioclase feldspars like Albite exhibit only a center of inversion.',
            credit: 'Wikimedia Commons'
        },
        {
            name: 'Kyanite',
            formula: 'Al2SiO5',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Kyanite-quartz-262489.jpg/640px-Kyanite-quartz-262489.jpg',
            description: 'Distinctive blue bladed crystals showing simple pinacoidal forms.',
            credit: 'Wikimedia Commons'
        }
    ],

    // ═════════════════════════════════════════════════════════════════════════
    // MONOCLINIC
    // ═════════════════════════════════════════════════════════════════════════
    '2': [
        {
            name: 'Sphene (Titanite)',
            formula: 'CaTiSiO5',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Titanite-Chlorite-t-58a.jpg/506px-Titanite-Chlorite-t-58a.jpg',
            description: 'Often forms wedge-shaped crystals exhibiting a single 2-fold rotation axis.',
            credit: 'Robert M. Lavinsky'
        }
    ],
    'm': [
        {
            name: 'Clinohedrite',
            formula: 'CaZnSiO4·H2O',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Clinohedrite-Hardystonite-248792.jpg/640px-Clinohedrite-Hardystonite-248792.jpg',
            description: 'A rare mineral that shows only a single mirror plane symmetry.',
            credit: 'Rob Lavinsky'
        }
    ],
    '2/m': [
        {
            name: 'Gypsum',
            formula: 'CaSO4·2H2O',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Gips_-_Naica.jpg/640px-Gips_-_Naica.jpg',
            description: 'Common sulfate mineral forming iconic "swallowtail" twins and monoclinic prisms.',
            credit: 'Wikimedia Commons'
        },
        {
            name: 'Orthoclase',
            formula: 'KAlSi3O8',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Orthoclase-B-200.jpg/640px-Orthoclase-B-200.jpg',
            description: 'Potassium feldspar showing the characteristic monoclinic symmetry with one 2-fold axis perpendicular to a mirror.',
            credit: 'Wikimedia Commons'
        }
    ],

    // ═════════════════════════════════════════════════════════════════════════
    // ORTHORHOMBIC
    // ═════════════════════════════════════════════════════════════════════════
    '222': [
        {
            name: 'Epsomite',
            formula: 'MgSO4·7H2O',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Epsomite-176885.jpg/585px-Epsomite-176885.jpg',
            description: 'Example of the sphenoidal class with three mutually perpendicular 2-fold axes.',
            credit: 'Rob Lavinsky'
        }
    ],
    'mm2': [
        {
            name: 'Hemimorphite',
            formula: 'Zn4Si2O7(OH)2·H2O',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Hemimorphite-181169.jpg/640px-Hemimorphite-181169.jpg',
            description: 'Specifically named for its hemimorphic development - different terminations at opposite ends of the vertical axis.',
            credit: 'Rob Lavinsky'
        }
    ],
    'mmm': [
        {
            name: 'Sulfur',
            formula: 'S',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Sulphur-es87a.jpg/640px-Sulphur-es87a.jpg',
            description: 'Native sulfur crystals perfectly illustrate the orthorhombic dipyramidal class.',
            credit: 'Rob Lavinsky'
        },
        {
            name: 'Topaz',
            formula: 'Al2SiO4(F,OH)2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Topaz-272314.jpg/439px-Topaz-272314.jpg',
            description: 'Well-developed prismatic crystals showing high symmetry of the orthorhombic system.',
            credit: 'Rob Lavinsky'
        }
    ],

    // ═════════════════════════════════════════════════════════════════════════
    // TETRAGONAL
    // ═════════════════════════════════════════════════════════════════════════
    '4': [
        {
            name: 'Wulfenite',
            formula: 'PbMoO4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Wulfenite-202330.jpg/600px-Wulfenite-202330.jpg',
            description: 'Often forms tabular square crystals.',
            credit: 'Rob Lavinsky'
        }
    ],
    '-4': [
        {
            name: 'Cahnite',
            formula: 'Ca2B(AsO4)(OH)4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Cahnite-167814.jpg/640px-Cahnite-167814.jpg',
            description: 'Extremely rare mineral belonging to the tetragonal disphenoidal class.',
            credit: 'Rob Lavinsky'
        }
    ],
    '4/m': [
        {
            name: 'Scheelite',
            formula: 'CaWO4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Scheelite-167660.jpg/612px-Scheelite-167660.jpg',
            description: 'Crystallizes in the tetragonal dipyramidal class.',
            credit: 'Rob Lavinsky'
        }
    ],
    '422': [
        {
            name: 'Phosgenite',
            formula: 'Pb2(CO3)Cl2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Phosgenite-224424.jpg/443px-Phosgenite-224424.jpg',
            description: 'A classic example of the tetragonal trapezohedral class.',
            credit: 'Rob Lavinsky'
        }
    ],
    '4mm': [
        {
            name: 'Diaboleite',
            formula: 'Pb2CuCl2(OH)4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Diaboleite-36220.jpg/640px-Diaboleite-36220.jpg',
            description: 'Shows hemimorphic tetragonal symmetry (ditetragonal pyramidal).',
            credit: 'Rob Lavinsky'
        }
    ],
    '-42m': [
        {
            name: 'Chalcopyrite',
            formula: 'CuFeS2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Chalcopyrite-Quartz-169829.jpg/640px-Chalcopyrite-Quartz-169829.jpg',
            description: 'Common sulfide resembling a tetrahedron but actually tetragonal scalenohedral.',
            credit: 'Rob Lavinsky'
        }
    ],
    '4/mmm': [
        {
            name: 'Zircon',
            formula: 'ZrSiO4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Zircon-150242.jpg/460px-Zircon-150242.jpg',
            description: 'The archetype for the highest symmetry class of the tetragonal system (ditetragonal dipyramidal).',
            credit: 'Rob Lavinsky'
        },
        {
            name: 'Rutile',
            formula: 'TiO2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Rutile-t05-18a.jpg/640px-Rutile-t05-18a.jpg',
            description: 'Shows prismatic habit with square cross-section.',
            credit: 'Rob Lavinsky'
        }
    ],

    // ═════════════════════════════════════════════════════════════════════════
    // TRIGONAL
    // ═════════════════════════════════════════════════════════════════════════
    '3': [
        {
            name: 'Dravite (Tourmaline)',
            formula: 'NaMg3Al6(BO3)3Si6O18(OH)4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Dravite-46487.jpg/640px-Dravite-46487.jpg',
            description: 'Some tourmalines exhibit simple 3-fold symmetry, typically hemimorphic.',
            credit: 'Rob Lavinsky'
        }
    ],
    '-3': [
        {
            name: 'Dolomite',
            formula: 'CaMg(CO3)2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Dolomite-49658.jpg/640px-Dolomite-49658.jpg',
            description: 'Forms rhombohedral crystals with a center of inversion (rhombohedral class).',
            credit: 'Rob Lavinsky'
        }
    ],
    '32': [
        {
            name: 'Quartz',
            formula: 'SiO2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Quartz-226879.jpg/545px-Quartz-226879.jpg',
            description: 'The most famous example of the trigonal trapezohedral class.',
            credit: 'Rob Lavinsky'
        }
    ],
    '3m': [
        {
            name: 'Elbaite (Tourmaline)',
            formula: 'Na(Li,Al)3Al6(BO3)3Si6O18(OH)4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Elbaite-236166.jpg/424px-Elbaite-236166.jpg',
            description: 'Clearly displays hemimorphic symmetry with different terminations (ditrigonal pyramidal).',
            credit: 'Rob Lavinsky'
        }
    ],
    '-3m': [
        {
            name: 'Calcite',
            formula: 'CaCO3',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Calcite-201886.jpg/640px-Calcite-201886.jpg',
            description: 'Highly symmetric rhombohedral crystals (hexagonal scalenohedral class).',
            credit: 'Rob Lavinsky'
        },
        {
            name: 'Corundum (Ruby)',
            formula: 'Al2O3',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Corundum-200781.jpg/640px-Corundum-200781.jpg',
            description: 'Hexagonal prisms to tabular crystals showing high trigonal symmetry.',
            credit: 'Rob Lavinsky'
        }
    ],

    // ═════════════════════════════════════════════════════════════════════════
    // HEXAGONAL
    // ═════════════════════════════════════════════════════════════════════════
    '6': [
        {
            name: 'Nepheline',
            formula: '(Na,K)AlSiO4',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Nepheline-172153.jpg/640px-Nepheline-172153.jpg',
            description: 'Forms hexagonal prisms with simple 6-fold rotation.',
            credit: 'Rob Lavinsky'
        }
    ],
    '-6': [
        {
            name: 'Inyoite',
            formula: 'CaB3O3(OH)5·4H2O',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Inyoite-155990.jpg/640px-Inyoite-155990.jpg',
            description: 'One of the few minerals that might crystallize in the trigonal dipyramidal class (-6).',
            credit: 'Rob Lavinsky'
        }
    ],
    '6/m': [
        {
            name: 'Apatite',
            formula: 'Ca5(PO4)3(F,Cl,OH)',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Apatite-Elbaite-288219.jpg/443px-Apatite-Elbaite-288219.jpg',
            description: 'The defining mineral for the hexagonal dipyramidal class.',
            credit: 'Rob Lavinsky'
        }
    ],
    '622': [
        {
            name: 'Beryl (Etched)',
            formula: 'Be3Al2Si6O18',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Beryl-172005.jpg/395px-Beryl-172005.jpg',
            description: 'Trapezohedral class, rare to see exclusive forms without mirror planes.',
            credit: 'Rob Lavinsky'
        }
    ],
    '6mm': [
        {
            name: 'Zincite',
            formula: 'ZnO',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Zincite-216264.jpg/498px-Zincite-216264.jpg',
            description: 'Hemimorphic hexagonal crystals (dihexagonal pyramidal).',
            credit: 'Rob Lavinsky'
        }
    ],
    '-6m2': [
        {
            name: 'Benitoite',
            formula: 'BaTiSi3O9',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Benitoite-Joaquinite-Ce-255956.jpg/456px-Benitoite-Joaquinite-Ce-255956.jpg',
            description: 'The classic example of the ditrigonal dipyramidal class, forming triangular bipyramids.',
            credit: 'Rob Lavinsky'
        }
    ],
    '6/mmm': [
        {
            name: 'Beryl (Aquamarine)',
            formula: 'Be3Al2Si6O18',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Beryl-215033.jpg/439px-Beryl-215033.jpg',
            description: 'Highest symmetry in the hexagonal system (dihexagonal dipyramidal).',
            credit: 'Rob Lavinsky'
        }
    ],

    // ═════════════════════════════════════════════════════════════════════════
    // CUBIC
    // ═════════════════════════════════════════════════════════════════════════
    '23': [
        {
            name: 'Cobaltite',
            formula: 'CoAsS',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Cobaltite-216345.jpg/477px-Cobaltite-216345.jpg',
            description: 'Tetartoidal class, showing lower cubic symmetry.',
            credit: 'Rob Lavinsky'
        }
    ],
    'm-3': [
        {
            name: 'Pyrite',
            formula: 'FeS2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Pyrite-282436.jpg/565px-Pyrite-282436.jpg',
            description: 'Diploidal class, famous for cubes with striated faces (pyritohedrons).',
            credit: 'Rob Lavinsky'
        }
    ],
    '432': [
        {
            name: 'Pollucite?',
            formula: '(Cs,Na)2Al2Si4O12·H2O',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Pollucite-219522.jpg/640px-Pollucite-219522.jpg',
            description: 'Gyroidal class is extremely rare in minerals.',
            credit: 'Rob Lavinsky'
        }
    ],
    '-43m': [
        {
            name: 'Tetrahedrite',
            formula: '(Cu,Fe)12Sb4S13',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Tetrahedrite-202353.jpg/640px-Tetrahedrite-202353.jpg',
            description: 'Forms distinctive tetrahedral crystals (hextetrahedral class).',
            credit: 'Rob Lavinsky'
        },
        {
            name: 'Sphalerite',
            formula: 'ZnS',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Sphalerite-Galena-166708.jpg/640px-Sphalerite-Galena-166708.jpg',
            description: 'Classic example of the hextetrahedral class.',
            credit: 'Rob Lavinsky'
        }
    ],
    'm-3m': [
        {
            name: 'Garnet',
            formula: 'X3Y2(SiO4)3',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Grossular-172159.jpg/529px-Grossular-172159.jpg',
            description: 'Forms dodecahedrons and trapezohedrons, showing the highest cubic symmetry.',
            credit: 'Rob Lavinsky'
        },
        {
            name: 'Fluorite',
            formula: 'CaF2',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Fluorite-252243.jpg/585px-Fluorite-252243.jpg',
            description: 'Commonly forms perfect cubes or octahedrons.',
            credit: 'Rob Lavinsky'
        }
    ]
};
