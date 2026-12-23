/*
  Termo 3D del hero (componente nativo del sitio, sin iframe). Lo monta HeroTermo con mountTermo(contenedor).
  Es una versión solo para la web del artefacto "Termo con stickers": el flask de 32 oz blanco mate con tapa y base
  rosadas, los stickers del portafolio con borde metálico (efecto en vivo) y la ranita a crochet colgando del asa.
  - Gira sola y flota; se puede girar con el dedo o el mouse (a los lados queda donde la dejas; la inclinación tiene
    límite y vuelve sola). Los stickers no se mueven. Fondo transparente: toma el color de la página.
  - Archivos en static/termo/: models/flask-32oz.glb (sin texturas, comprimido con meshopt) y stickers/*.webp + *.holo.webp.
  - Modelo 3D: "32oz Water Flask" de Discover (Sketchfab), CC-BY 4.0 — el crédito va en el footer.
*/
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

import { START, PLAIN } from './archivos.js';
/* el asa del flask como línea (en coordenadas del modelo, antes de girarlo FLASK_YAW) y el alto de la tapa */
const STRAP = { top: 10.45, bar: 0.18, pts: [[-1.05, 10.18, -2.15], [-0.9, 10.18, -2.38], [-0.6, 10.18, -2.58], [-0.3, 10.18, -2.65], [0, 10.18, -2.67], [0.3, 10.18, -2.65], [0.6, 10.18, -2.58], [0.9, 10.18, -2.38], [1.05, 10.18, -2.15]] };
const FLASK_YAW = -Math.PI / 2;

/* puntos precalculados sobre el tejido de la ranita (ver onSurface en buildCrochetFrog) */
const SURF = {
  '-1.41,2.7,1.26,0.47,-0.9,-0.42': [-0.208781, 0.399794, 0.18657, -0.0103964, 0.548548, 0.836054],
  '1.41,2.7,1.26,-0.47,-0.9,-0.42': [0.204965, 0.392487, 0.183161, -0.686172, 0.496075, 0.53205],
  '-2.85,-0.06,1.35,0.95,0.02,-0.45': [-0.681645, -0.0143504, 0.322885, -0.797387, 0.537761, -0.273838],
  '-1.5,-1.65,2.25,0.5,0.55,-0.75': [-0.296967, -0.326663, 0.44545, -0.862204, 0.0783158, 0.500471],
  '2.85,-0.06,1.35,-0.95,0.02,-0.45': [0.685883, -0.0144396, 0.324892, 0.808268, 0.556891, 0.191246],
  '1.5,-1.65,2.25,-0.5,0.55,-0.75': [0.295055, -0.324561, 0.442583, -0.358472, 0.0118992, 0.933465],
  '-0.5262,0.002,3,0,0,-1': [-0.526205, 0.002, 0.436169, -0.28361, 0.928656, 0.239088],
  '-0.5,-0.006,3,0,0,-1': [-0.5, -0.006, 0.462723, -0.560978, 0.809721, 0.17221],
  '-0.4738,-0.014,3,0,0,-1': [-0.473795, -0.014, 0.475551, -0.426278, 0.5719, 0.70087],
  '-0.5567,0.024,3,0,0,-1': [-0.556654, 0.024, 0.404556, -0.514061, -0.706803, 0.485974],
  '-0.5,0.016,3,0,0,-1': [-0.5, 0.016, 0.435318, -0.538557, -0.695802, 0.4752],
  '-0.4433,0.008,3,0,0,-1': [-0.443346, 0.008, 0.468851, -0.303292, 0.896528, 0.322879],
  '-0.579,0.046,3,0,0,-1': [-0.579, 0.046, 0.402906, -0.803318, -0.494118, 0.332456],
  '-0.5,0.038,3,0,0,-1': [-0.5, 0.038, 0.451132, -0.740249, -0.540521, 0.399835],
  '-0.421,0.03,3,0,0,-1': [-0.421, 0.03, 0.473652, -0.58008, 0.272781, 0.767527],
  '-0.59,0.068,3,0,0,-1': [-0.59, 0.068, 0.399995, -0.612934, 0.0958592, 0.784298],
  '-0.5,0.06,3,0,0,-1': [-0.5, 0.06, 0.46093, -0.670415, 0.00699815, 0.741953],
  '-0.41,0.052,3,0,0,-1': [-0.41, 0.052, 0.478567, -0.900325, -0.111624, 0.420659],
  '-0.579,0.09,3,0,0,-1': [-0.579, 0.09, 0.394643, -0.43877, 0.241667, 0.865493],
  '-0.5,0.082,3,0,0,-1': [-0.5, 0.082, 0.453479, -0.517624, 0.222787, 0.826094],
  '-0.421,0.074,3,0,0,-1': [-0.421, 0.074, 0.476742, 0.397063, -0.416478, 0.817855],
  '-0.5567,0.112,3,0,0,-1': [-0.556654, 0.112, 0.382554, -0.098627, 0.895618, 0.433753],
  '-0.5,0.104,3,0,0,-1': [-0.5, 0.104, 0.427766, -0.566988, 0.751278, 0.337795],
  '-0.4433,0.096,3,0,0,-1': [-0.443346, 0.096, 0.478888, -0.629483, 0.631998, 0.452028],
  '-0.5262,0.134,3,0,0,-1': [-0.526205, 0.134, 0.380123, -0.572546, -0.502516, 0.647819],
  '-0.5,0.126,3,0,0,-1': [-0.5, 0.126, 0.390042, -0.760329, 0.281042, 0.58559],
  '-0.4738,0.118,3,0,0,-1': [-0.473795, 0.118, 0.417394, -0.111489, 0.988885, 0.0983733],
  '0.4738,0.002,3,0,0,-1': [0.473795, 0.002, 0.466121, 0.263242, 0.930471, 0.254809],
  '0.5,-0.006,3,0,0,-1': [0.5, -0.006, 0.458197, 0.364478, 0.557002, 0.746261],
  '0.5262,-0.014,3,0,0,-1': [0.526205, -0.014, 0.454264, 0.638155, 0.680825, 0.359494],
  '0.4433,0.024,3,0,0,-1': [0.443346, 0.024, 0.463355, 0.6845, -0.0211821, 0.728705],
  '0.5,0.016,3,0,0,-1': [0.5, 0.016, 0.435438, 0.528476, -0.709417, 0.466305],
  '0.5567,0.008,3,0,0,-1': [0.556654, 0.008, 0.403011, 0.418567, 0.891376, 0.173929],
  '0.421,0.046,3,0,0,-1': [0.421, 0.046, 0.493415, 0.663853, -0.59103, 0.458239],
  '0.5,0.038,3,0,0,-1': [0.5, 0.038, 0.451711, 0.59275, -0.486367, 0.641945],
  '0.579,0.03,3,0,0,-1': [0.579, 0.03, 0.394592, 0.623852, -0.704759, 0.337821],
  '0.41,0.068,3,0,0,-1': [0.41, 0.068, 0.502873, 0.163001, 0.215005, 0.962914],
  '0.5,0.06,3,0,0,-1': [0.5, 0.06, 0.460607, 0.841348, -0.0154242, 0.540274],
  '0.59,0.052,3,0,0,-1': [0.59, 0.052, 0.398543, 0.491065, -0.254365, 0.833159],
  '0.421,0.09,3,0,0,-1': [0.421, 0.09, 0.490791, 0.0447707, 0.819331, 0.57157],
  '0.5,0.082,3,0,0,-1': [0.5, 0.082, 0.454634, 0.421483, 0.693556, 0.584236],
  '0.579,0.074,3,0,0,-1': [0.579, 0.074, 0.402058, -0.162844, 0.441018, 0.882601],
  '0.4433,0.112,3,0,0,-1': [0.443346, 0.112, 0.450697, 0.611524, 0.576595, 0.541827],
  '0.5,0.104,3,0,0,-1': [0.5, 0.104, 0.41939, -0.481243, 0.686195, 0.545473],
  '0.5567,0.096,3,0,0,-1': [0.556654, 0.096, 0.395629, 0.173164, 0.471467, 0.864716],
  '0.4738,0.134,3,0,0,-1': [0.473795, 0.134, 0.404493, 0.761234, 0.286713, 0.581651],
  '0.5,0.126,3,0,0,-1': [0.5, 0.126, 0.391799, -0.0434108, 0.260602, 0.96447],
  '0.5262,0.118,3,0,0,-1': [0.526205, 0.118, 0.378025, 0.264035, 0.946431, 0.185887],
  '-0.03,-0.06,3,0,0,-1': [-0.03, -0.06, 0.59622, 0.62606, -0.460056, 0.629601],
  '-0.03,-0.045,3,0,0,-1': [-0.03, -0.045, 0.600069, 0.185016, 0.43635, 0.880549],
  '-0.03,-0.03,3,0,0,-1': [-0.03, -0.03, 0.597375, 0.199804, -0.0119875, 0.979763],
  '-0.03,-0.015,3,0,0,-1': [-0.03, -0.015, 0.591565, -0.356544, 0.768794, 0.530879],
  '-0.03,0,3,0,0,-1': [-0.03, 5.55112e-17, 0.578393, -0.258879, 0.931423, 0.255799],
  '-0.015,-0.06,3,0,0,-1': [-0.015, -0.06, 0.585935, 0.859637, -0.328131, 0.391604],
  '-0.015,-0.045,3,0,0,-1': [-0.015, -0.045, 0.592156, 0.746602, -0.20844, 0.631774],
  '-0.015,-0.03,3,0,0,-1': [-0.015, -0.03, 0.594196, 0.727964, -0.00827134, 0.685566],
  '-0.015,-0.015,3,0,0,-1': [-0.015, -0.015, 0.593801, 0.673944, 0.434067, 0.597817],
  '-0.015,0,3,0,0,-1': [-0.015, 5.55112e-17, 0.583438, 0.223387, 0.908862, 0.352232],
  '0,-0.06,3,0,0,-1': [0, -0.06, 0.571501, 0.819096, -0.0161079, 0.57343],
  '0,-0.045,3,0,0,-1': [0, -0.045, 0.577852, 0.78665, -0.500463, 0.36155],
  '0,-0.03,3,0,0,-1': [0, -0.03, 0.585021, 0.762363, -0.0991085, 0.639516],
  '0,-0.015,3,0,0,-1': [0, -0.015, 0.585035, 0.673944, 0.434067, 0.597817],
  '0,0,3,0,0,-1': [0, 5.55112e-17, 0.578507, 0.223387, 0.908862, 0.352232],
  '0.015,-0.06,3,0,0,-1': [0.015, -0.06, 0.584673, -0.76985, -0.290232, 0.568415],
  '0.015,-0.045,3,0,0,-1': [0.015, -0.045, 0.585924, -0.874968, -0.027507, 0.483399],
  '0.015,-0.03,3,0,0,-1': [0.015, -0.03, 0.587121, -0.419781, 0.408309, 0.810597],
  '0.015,-0.015,3,0,0,-1': [0.015, -0.015, 0.583934, 0.107932, 0.60009, 0.792617],
  '0.015,0,3,0,0,-1': [0.015, 5.55112e-17, 0.57714, 0.0745498, 0.917117, 0.391585],
  '0.03,-0.06,3,0,0,-1': [0.03, -0.06, 0.592155, -0.803646, 0.0133138, 0.594959],
  '0.03,-0.045,3,0,0,-1': [0.03, -0.045, 0.595056, -0.632883, -0.197677, 0.748588],
  '0.03,-0.03,3,0,0,-1': [0.03, -0.03, 0.594038, -0.663808, 0.436592, 0.607245],
  '0.03,-0.015,3,0,0,-1': [0.03, -0.015, 0.588671, -0.503453, 0.67184, 0.543292],
  '0.03,0,3,0,0,-1': [0.03, 5.55112e-17, 0.579958, -0.173865, 0.938695, 0.297696],
  '-0.13,0.02,3,0,0,-1': [-0.13, 0.02, 0.559208, -0.157454, -0.728017, 0.667233],
  '-0.13,0.035,3,0,0,-1': [-0.13, 0.035, 0.568326, 0.0224212, -0.700719, 0.713085],
  '-0.13,0.05,3,0,0,-1': [-0.13, 0.05, 0.575967, 0.0224212, -0.700719, 0.713085],
  '-0.13,0.065,3,0,0,-1': [-0.13, 0.065, 0.575832, -0.591423, 0.475541, 0.651214],
  '-0.13,0.08,3,0,0,-1': [-0.13, 0.08, 0.573034, -0.0375207, 0.298438, 0.953691],
  '-0.115,0.02,3,0,0,-1': [-0.115, 0.02, 0.561179, -0.132559, -0.748555, 0.649687],
  '-0.115,0.035,3,0,0,-1': [-0.115, 0.035, 0.569669, -0.206722, -0.665641, 0.71707],
  '-0.115,0.05,3,0,0,-1': [-0.115, 0.05, 0.57694, -0.11867, -0.703947, 0.700269],
  '-0.115,0.065,3,0,0,-1': [-0.115, 0.065, 0.577735, -0.117496, 0.616203, 0.778774],
  '-0.115,0.08,3,0,0,-1': [-0.115, 0.08, 0.566882, 0.00681137, 0.925291, 0.379198],
  '-0.1,0.02,3,0,0,-1': [-0.1, 0.02, 0.563148, -0.211207, -0.742023, 0.636234],
  '-0.1,0.035,3,0,0,-1': [-0.1, 0.035, 0.571951, -0.296092, -0.468583, 0.832322],
  '-0.1,0.05,3,0,0,-1': [-0.1, 0.05, 0.57743, 0.0655153, -0.665526, 0.743494],
  '-0.1,0.065,3,0,0,-1': [-0.1, 0.065, 0.579576, 0.166321, 0.214391, 0.962483],
  '-0.1,0.08,3,0,0,-1': [-0.1, 0.08, 0.574995, -0.30248, 0.303117, 0.903674],
  '-0.085,0.02,3,0,0,-1': [-0.085, 0.02, 0.562667, 0.51345, -0.65041, 0.559764],
  '-0.085,0.035,3,0,0,-1': [-0.085, 0.035, 0.571482, 0.587537, -0.545272, 0.597895],
  '-0.085,0.05,3,0,0,-1': [-0.085, 0.05, 0.576383, 0.470643, -0.407369, 0.782653],
  '-0.085,0.065,3,0,0,-1': [-0.085, 0.065, 0.57876, -0.00984276, 0.220522, 0.975332],
  '-0.085,0.08,3,0,0,-1': [-0.085, 0.08, 0.576686, 0.000493111, 0.310415, 0.950601],
  '-0.07,0.02,3,0,0,-1': [-0.07, 0.02, 0.560733, 0.0317569, -0.11155, 0.993251],
  '-0.07,0.035,3,0,0,-1': [-0.07, 0.035, 0.56381, 0.631485, -0.520197, 0.574998],
  '-0.07,0.05,3,0,0,-1': [-0.07, 0.05, 0.570845, 0.631485, -0.520197, 0.574998],
  '-0.07,0.065,3,0,0,-1': [-0.07, 0.065, 0.574329, 0.788761, -0.229778, 0.570139],
  '-0.07,0.08,3,0,0,-1': [-0.07, 0.08, 0.575616, 0.699576, 0.212624, 0.682191],
  '0.07,0.02,3,0,0,-1': [0.07, 0.02, 0.560374, 0.108623, -0.0256152, 0.993753],
  '0.07,0.035,3,0,0,-1': [0.07, 0.035, 0.559726, 0.205758, 0.24086, 0.948499],
  '0.07,0.05,3,0,0,-1': [0.07, 0.05, 0.560236, 0.832053, -0.384128, 0.400166],
  '0.07,0.065,3,0,0,-1': [0.07, 0.065, 0.5677, 0.832053, -0.384128, 0.400166],
  '0.07,0.08,3,0,0,-1': [0.07, 0.08, 0.570596, 0.736085, -0.161605, 0.657315],
  '0.085,0.02,3,0,0,-1': [0.085, 0.02, 0.559378, 0.139194, -0.0485976, 0.989072],
  '0.085,0.035,3,0,0,-1': [0.085, 0.035, 0.5585, 0.108546, 0.335976, 0.935595],
  '0.085,0.05,3,0,0,-1': [0.085, 0.05, 0.555641, 0.197729, 0.390733, 0.899017],
  '0.085,0.065,3,0,0,-1': [0.085, 0.065, 0.553924, 0.895762, 0.14559, 0.420016],
  '0.085,0.08,3,0,0,-1': [0.085, 0.08, 0.551982, 0.920869, -0.116297, 0.372123],
  '0.1,0.02,3,0,0,-1': [0.1, 0.02, 0.56178, 0.124843, -0.677748, 0.724618],
  '0.1,0.035,3,0,0,-1': [0.1, 0.035, 0.565324, -0.554838, -0.317101, 0.769157],
  '0.1,0.05,3,0,0,-1': [0.1, 0.05, 0.566321, -0.834485, 0.163158, 0.526322],
  '0.1,0.065,3,0,0,-1': [0.1, 0.065, 0.564281, -0.851141, 0.180931, 0.49277],
  '0.1,0.08,3,0,0,-1': [0.1, 0.08, 0.562465, -0.850691, 0.104556, 0.515163],
  '0.115,0.02,3,0,0,-1': [0.115, 0.02, 0.561416, 0.128967, -0.764094, 0.632082],
  '0.115,0.035,3,0,0,-1': [0.115, 0.035, 0.568766, -0.115132, -0.562909, 0.818461],
  '0.115,0.05,3,0,0,-1': [0.115, 0.05, 0.573079, -0.382115, -0.360771, 0.850784],
  '0.115,0.065,3,0,0,-1': [0.115, 0.065, 0.573614, -0.616801, 0.193565, 0.762947],
  '0.115,0.08,3,0,0,-1': [0.115, 0.08, 0.569102, -0.160262, 0.228522, 0.960257],
  '0.13,0.02,3,0,0,-1': [0.13, 0.02, 0.559736, 0.148132, -0.764207, 0.62773],
  '0.13,0.035,3,0,0,-1': [0.13, 0.035, 0.568915, 0.191237, -0.520818, 0.831971],
  '0.13,0.05,3,0,0,-1': [0.13, 0.05, 0.574327, 0.266727, -0.566337, 0.77982],
  '0.13,0.065,3,0,0,-1': [0.13, 0.065, 0.576447, 0.450283, 0.0113615, 0.892814],
  '0.13,0.08,3,0,0,-1': [0.13, 0.08, 0.574629, 0.121653, 0.738861, 0.662786],
  '-0.08,-0.02,3,0,0,-1': [-0.08, -0.02, 0.59034, 0.315114, 0.0951886, 0.944268],
  '-0.08,-0.005,3,0,0,-1': [-0.08, -0.005, 0.584052, -0.132891, 0.862154, 0.488908],
  '-0.08,0.01,3,0,0,-1': [-0.08, 0.01, 0.562624, -0.0436489, 0.949683, 0.310156],
  '-0.08,0.025,3,0,0,-1': [-0.08, 0.025, 0.563301, 0.51345, -0.65041, 0.559764],
  '-0.08,0.04,3,0,0,-1': [-0.08, 0.04, 0.571299, 0.587537, -0.545272, 0.597895],
  '-0.065,-0.02,3,0,0,-1': [-0.065, -0.02, 0.581907, 0.831689, 0.338655, 0.440007],
  '-0.065,-0.005,3,0,0,-1': [-0.065, -0.005, 0.577312, 0.728498, 0.45438, 0.51267],
  '-0.065,0.01,3,0,0,-1': [-0.065, 0.01, 0.56385, -0.0319172, 0.955886, 0.291999],
  '-0.065,0.025,3,0,0,-1': [-0.065, 0.025, 0.560941, 0.0317569, -0.11155, 0.993251],
  '-0.065,0.04,3,0,0,-1': [-0.065, 0.04, 0.563308, 0.631485, -0.520197, 0.574998],
  '-0.05,-0.02,3,0,0,-1': [-0.05, -0.02, 0.575721, -0.700327, 0.669509, 0.247587],
  '-0.05,-0.005,3,0,0,-1': [-0.05, -0.005, 0.569992, -0.734922, 0.21245, 0.644015],
  '-0.05,0.01,3,0,0,-1': [-0.05, 0.01, 0.562199, -0.059801, 0.639207, 0.766706],
  '-0.05,0.025,3,0,0,-1': [-0.05, 0.025, 0.561316, -0.212143, 0.0326997, 0.976691],
  '-0.05,0.04,3,0,0,-1': [-0.05, 0.04, 0.55966, -0.20274, 0.260687, 0.943896],
  '-0.035,-0.02,3,0,0,-1': [-0.035, -0.02, 0.592563, -0.44018, 0.582624, 0.683221],
  '-0.035,-0.005,3,0,0,-1': [-0.035, -0.005, 0.581265, -0.404956, 0.781758, 0.4742],
  '-0.035,0.01,3,0,0,-1': [-0.035, 0.01, 0.564272, -0.0187165, 0.916241, 0.400189],
  '-0.035,0.025,3,0,0,-1': [-0.035, 0.025, 0.562741, -0.788881, -0.0670959, 0.610873],
  '-0.035,0.04,3,0,0,-1': [-0.035, 0.04, 0.561377, -0.926018, 0.110815, 0.360847],
  '-0.02,-0.02,3,0,0,-1': [-0.02, -0.02, 0.596381, 0.199804, -0.0119875, 0.979763],
  '-0.02,-0.005,3,0,0,-1': [-0.02, -0.005, 0.58754, -0.356544, 0.768794, 0.530879],
  '-0.02,0.01,3,0,0,-1': [-0.02, 0.01, 0.564763, -0.258879, 0.931423, 0.255799],
  '-0.02,0.025,3,0,0,-1': [-0.02, 0.025, 0.569734, -0.0315349, -0.737814, 0.674267],
  '-0.02,0.04,3,0,0,-1': [-0.02, 0.04, 0.575447, -0.704911, -0.371967, 0.603938],
  '0.02,-0.02,3,0,0,-1': [0.02, -0.02, 0.586175, -0.61541, 0.352946, 0.704769],
  '0.02,-0.005,3,0,0,-1': [0.02, -0.005, 0.580246, -0.34156, 0.563864, 0.751927],
  '0.02,0.01,3,0,0,-1': [0.02, 0.01, 0.564683, 0.0183981, 0.919191, 0.393381],
  '0.02,0.025,3,0,0,-1': [0.02, 0.025, 0.570257, 0.0552479, -0.761426, 0.645893],
  '0.02,0.04,3,0,0,-1': [0.02, 0.04, 0.577781, -0.26302, -0.437971, 0.859652],
  '0.035,-0.02,3,0,0,-1': [0.035, -0.02, 0.593144, -0.663808, 0.436592, 0.607245],
  '0.035,-0.005,3,0,0,-1': [0.035, -0.005, 0.584662, -0.503453, 0.67184, 0.543292],
  '0.035,0.01,3,0,0,-1': [0.035, 0.01, 0.565126, -0.173865, 0.938695, 0.297696],
  '0.035,0.025,3,0,0,-1': [0.035, 0.025, 0.569724, 0.0307278, -0.753256, 0.65701],
  '0.035,0.04,3,0,0,-1': [0.035, 0.04, 0.577656, 0.0682532, -0.637255, 0.767625],
  '0.05,-0.02,3,0,0,-1': [0.05, -0.02, 0.594242, 0.00912352, 0.597711, 0.80166],
  '0.05,-0.005,3,0,0,-1': [0.05, -0.005, 0.58404, 0.00418299, 0.83105, 0.556183],
  '0.05,0.01,3,0,0,-1': [0.05, 0.01, 0.564604, 0.0699049, 0.947229, 0.312842],
  '0.05,0.025,3,0,0,-1': [0.05, 0.025, 0.567447, 0.0578885, -0.667689, 0.742186],
  '0.05,0.04,3,0,0,-1': [0.05, 0.04, 0.574529, 0.299424, -0.583461, 0.754929],
  '0.065,-0.02,3,0,0,-1': [0.065, -0.02, 0.578847, 0.942696, 0.0956596, 0.319647],
  '0.065,-0.005,3,0,0,-1': [0.065, -0.005, 0.573797, 0.706842, 0.603184, 0.369518],
  '0.065,0.01,3,0,0,-1': [0.065, 0.01, 0.563586, 0.0344291, 0.948474, 0.31498],
  '0.065,0.025,3,0,0,-1': [0.065, 0.025, 0.561125, 0.591338, -0.552332, 0.587578],
  '0.065,0.04,3,0,0,-1': [0.065, 0.04, 0.562277, 0.772849, 0.165926, 0.612514],
  '0.08,-0.02,3,0,0,-1': [0.08, -0.02, 0.579438, -0.693204, 0.646028, 0.319556],
  '0.08,-0.005,3,0,0,-1': [0.08, -0.005, 0.570875, -0.625644, 0.22721, 0.746288],
  '0.08,0.01,3,0,0,-1': [0.08, 0.01, 0.560354, 0.108732, 0.625491, 0.772618],
  '0.08,0.025,3,0,0,-1': [0.08, 0.025, 0.559831, 0.116882, -0.0256049, 0.992816],
  '0.08,0.04,3,0,0,-1': [0.08, 0.04, 0.557943, 0.205758, 0.24086, 0.948499],
  '0,3,0,0,-1,0': [0, 0.432752, 0, -0.205732, 0.899394, -0.3857]
};

export function mountTermo(host, { base = '', onReady = () => {}, onError = () => {}, onRestore = () => {}, onGrab = () => {} } = {}) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* el canvas se sale de la columna (BLEED por lado) para que la ranita, al balancearse, nunca se corte en un borde;
     no recibe clics: el arrastre se toma sobre la columna (host) */
  const BLEED = { x: 0.35, y: 0.2 };
  const canvas = document.createElement('canvas');
  canvas.style.cssText = `position:absolute;left:${-BLEED.x * 100}%;top:${-BLEED.y * 100}%;width:${(1 + 2 * BLEED.x) * 100}%;height:${(1 + 2 * BLEED.y) * 100}%;display:block;pointer-events:none`;
  host.appendChild(canvas);
  host.style.touchAction = 'pan-y';
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let alive = true, mostrando = false, ranitaLista = false;   /* mostrando: ya se ve; hasta entonces el termo se arma pero no se dibuja */

  /* ---------- escena ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  /* el celular puede cortar el 3D (poca memoria, muchas pestañas): mientras tanto vuelve la foto fija */
  canvas.addEventListener('webglcontextlost', () => { if (alive) onError(); });
  canvas.addEventListener('webglcontextrestored', () => { if (alive) onRestore(); });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  /* tono "Khronos PBR Neutral": el estándar para fotos de producto. ACES (el de antes) oscurece y desatura,
     y dejaba el blanco grisáceo y las sombras sucias; este respeta el color real y solo comprime las luces altas */
  if (!THREE.ShaderChunk.tonemapping_pars_fragment.includes('StartCompression')) {
    THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
      'vec3 CustomToneMapping( vec3 color ) { return color; }',
      `vec3 CustomToneMapping( vec3 color ) {
        const float StartCompression = 0.8 - 0.04;
        const float Desaturation = 0.15;
        color *= toneMappingExposure;
        float x = min( color.r, min( color.g, color.b ) );
        float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
        color -= offset;
        float peak = max( color.r, max( color.g, color.b ) );
        if ( peak < StartCompression ) return color;
        float d = 1. - StartCompression;
        float newPeak = 1. - d * d / ( peak + d - StartCompression );
        color *= newPeak / peak;
        float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
        return mix( color, vec3( newPeak ), g );
      }`);
  }
  renderer.toneMapping = THREE.CustomToneMapping;
  const EXPOSICION = 1.0;   /* propia del tono neutral (los stickers no pasan por el tono: se ven igual) */
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 120);
  camera.position.set(0, 1.2, 27); camera.lookAt(0, 0, 0);
  const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(7, 12, 10);
  const rim = new THREE.DirectionalLight(0xbfd0ff, 0.9); rim.position.set(-9, 4, -8);
  const hemi = new THREE.HemisphereLight(0xffffff, 0xeae4e8, 0.3);   /* el suelo claro y tibio: sombras de color, no grises */
  scene.add(key, rim, hemi);

  /* ---------- materiales y grupos ---------- */
  /* pintura en polvo mate: no es metal (con metal el blanco se veía gris y sucio) */
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: '#F3F1EC', metalness: 0, roughness: 0.62, clearcoat: 0 });
  const lidMat = new THREE.MeshStandardMaterial({ color: '#F2A3C2', roughness: 0.78, metalness: 0 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#CDD0D6', metalness: 1, roughness: 0.22 });
  /* base de silicona */
  const boot = new THREE.Mesh(new THREE.LatheGeometry([[0, -0.03], [1.6, -0.03], [1.86, 0], [1.97, 0.1], [2.0, 0.24], [2.0, 0.68], [1.98, 0.76], [1.94, 0.8], [1.92, 0.82]].map(([x, y]) => new THREE.Vector2(x, y)), 120), lidMat);
  /* grab: lo que gira la persona · rig: flote · spin: de frente con el asa hacia la derecha · thermos: el objeto */
  const grab = new THREE.Group(), rig = new THREE.Group(), spin = new THREE.Group(), thermos = new THREE.Group();
  grab.add(rig); rig.add(spin); spin.add(thermos); thermos.add(boot); scene.add(grab);
  spin.rotation.y = -0.35;
  const active = { attach: () => null };   /* el llavero cuelga del asa cuando el modelo está cargado */
  let bodyMesh = null;

  /* los decals se calculan con el termo en su sistema local (sin inclinación ni giro) */
  function local(fn) {
    const nodes = [grab, rig, spin, thermos], saved = nodes.map((n) => [n.position.clone(), n.quaternion.clone()]);
    nodes.forEach((n) => { n.position.set(0, 0, 0); n.quaternion.identity(); });
    scene.updateMatrixWorld(true);
    const r = fn();
    nodes.forEach((n, i) => { n.position.copy(saved[i][0]); n.quaternion.copy(saved[i][1]); });
    scene.updateMatrixWorld(true);
    return r;
  }

  const stickers = [];
  /* ---------- material de los stickers: vinilo + holográfico en vivo ----------
     Cada sticker holográfico trae una máscara (stickers/x.holo.webp) que marca dónde va el arcoíris. El color no viene
     pintado en la imagen: se calcula aquí, igual para todos, con la paleta del portafolio, y cambia con el ángulo
     de la superficie y de la luz. Los ajustes viven en LAB (se mueven desde el Laboratorio del panel). */
  const LAB_DEFAULT = {   /* ajustes que eligió Panchy en el Laboratorio (dic 2026) */
    holo: 0.68, rainbow: 0.42, metalLight: '#F6F7FB', metalDark: '#9BA1AD', tint: '#FFFFFF', bands: 4,
    freq: 0.4, angle: 2.4, glint: 1.65, holoGlow: 0.87, holoRough: 0.56,
    vinylRough: 0.41, vinylGlow: 0.43, reflect: 0.09, light: 0.35, lightDir: 4, lightElev: 25, lightColor: '#FFFFFF', rimLight: 1.4, ambient: 0.33, exposure: 0.83
  };
  const LAB = { ...LAB_DEFAULT };
  const HOLO_PAL = ['#F9C6E6', '#D6CBFF', '#BFE3FB', '#C9F5D9', '#FFF1B8'].map((c) => new THREE.Color(c));
  const holoU = {
    uHolo: { value: LAB.holo }, uFreq: { value: LAB.freq }, uAngle: { value: LAB.angle }, uGlint: { value: LAB.glint },
    uHoloGlow: { value: LAB.holoGlow }, uHoloRough: { value: LAB.holoRough }, uPal: { value: HOLO_PAL }, uLightV: { value: new THREE.Vector3(0.4, 0.6, 0.7) },
    uRainbow: { value: LAB.rainbow }, uBands: { value: LAB.bands },
    uMetalL: { value: new THREE.Color(LAB.metalLight) }, uMetalD: { value: new THREE.Color(LAB.metalDark) }, uTint: { value: new THREE.Color(LAB.tint) }
  };
  const NO_HOLO = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); NO_HOLO.needsUpdate = true;
  function stickerMaterial(tex, holoCanvas) {
    const holoTex = holoCanvas ? new THREE.CanvasTexture(holoCanvas) : NO_HOLO;
    const mat = new THREE.MeshStandardMaterial({
      map: tex, transparent: true, roughness: LAB.vinylRough, metalness: 0, depthWrite: false, toneMapped: false, envMapIntensity: LAB.reflect,
      emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: LAB.vinylGlow,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4
    });
    const uSize = { value: new THREE.Vector2(3, 3) };
    mat.userData.uSize = uSize;
    if (!holoCanvas) return mat;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, holoU, { holoMap: { value: holoTex }, uSize });
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
  uniform sampler2D holoMap; uniform float uHolo, uFreq, uAngle, uGlint, uHoloGlow, uHoloRough, uRainbow, uBands; uniform vec3 uPal[5]; uniform vec3 uLightV, uMetalL, uMetalD, uTint; uniform vec2 uSize;
  vec3 holoPal(float t) { t = fract(t) * 5.0; int i = int(floor(t)); float f = smoothstep(0.0, 1.0, fract(t));
    vec3 a = uPal[0], b = uPal[1];
    if (i == 1) { a = uPal[1]; b = uPal[2]; } else if (i == 2) { a = uPal[2]; b = uPal[3]; } else if (i == 3) { a = uPal[3]; b = uPal[4]; } else if (i == 4) { a = uPal[4]; b = uPal[0]; }
    return mix(a, b, f); }
  float hm = 0.0; vec3 holoCol = vec3(0.0);`)
        .replace('#include <map_fragment>', `#include <map_fragment>
  hm = texture2D(holoMap, vMapUv).r * uHolo;
  {
    vec3 nV = normalize(vNormal);
    /* fase del arcoíris: diagonal sobre el sticker (en unidades del mundo, así todos repiten igual de seguido)
       + cuánto se inclina la superficie respecto de la cámara */
    float ph = (vMapUv.x * uSize.x + (1.0 - vMapUv.y) * uSize.y) * uFreq + (nV.x * 0.9 + nV.y * 0.6) * uAngle;
    /* metal: bandas claras y oscuras que corren con el ángulo; el arcoíris se mezcla encima según uRainbow */
    float band = pow(0.5 + 0.5 * cos(ph * 6.2831853), uBands);
    vec3 metal = mix(uMetalD, uMetalL, band) * uTint;
    holoCol = mix(metal, holoPal(ph), uRainbow);
    diffuseColor.rgb = mix(diffuseColor.rgb, holoCol, hm);
  }`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, uHoloRough, hm);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  {
    vec3 nV = normalize(vNormal), vV = normalize(vViewPosition);
    /* destello: donde el reflejo de la luz principal pega en la lámina, brilla más y más blanco */
    float g = pow(max(0.0, dot(reflect(-vV, nV), normalize(uLightV))), 14.0);
    totalEmissiveRadiance = mix(totalEmissiveRadiance, holoCol * uHoloGlow + mix(holoCol, vec3(1.0), 0.5) * g * uGlint, hm);
  }`);
    };
    return mat;
  }
  /* la dirección de la luz principal en coordenadas de la cámara (para el destello), cada cuadro */
  const _lv = new THREE.Vector3();
  function updateHoloLight() { _lv.copy(key.position).normalize().transformDirection(camera.matrixWorldInverse); holoU.uLightV.value.copy(_lv); }
  function applyLab() {
    holoU.uHolo.value = LAB.holo; holoU.uFreq.value = LAB.freq; holoU.uAngle.value = LAB.angle; holoU.uGlint.value = LAB.glint;
    holoU.uHoloGlow.value = LAB.holoGlow; holoU.uHoloRough.value = LAB.holoRough;
    holoU.uRainbow.value = LAB.rainbow; holoU.uBands.value = LAB.bands;
    holoU.uMetalL.value.set(LAB.metalLight); holoU.uMetalD.value.set(LAB.metalDark); holoU.uTint.value.set(LAB.tint);
    stickers.forEach((s) => { const m = s.mesh.material; m.roughness = LAB.vinylRough; m.emissiveIntensity = LAB.vinylGlow; m.envMapIntensity = LAB.reflect; });
    key.intensity = LAB.light; key.color.set(LAB.lightColor); rim.intensity = LAB.rimLight; hemi.intensity = LAB.ambient;
    const a = THREE.MathUtils.degToRad(LAB.lightDir), e = THREE.MathUtils.degToRad(LAB.lightElev), r = 16;
    key.position.set(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r);
    renderer.toneMappingExposure = EXPOSICION;
  }


  /* ---------- stickers sobre el cuerpo (decals) ---------- */
  const ray = new THREE.Raycaster(), projector = new THREE.Object3D();
  let order = 10;
  const dims = (s) => (s.aspect >= 1 ? [s.size, s.size / s.aspect] : [s.size * s.aspect, s.size]);
  function placeSticker(s) {
    s.mesh.material.userData.uSize?.value.set(s.size, s.size / s.aspect);
    const geo = local(() => {
      const o = new THREE.Vector3(Math.sin(s.theta) * 14, s.y, Math.cos(s.theta) * 14);
      ray.set(o, new THREE.Vector3(-Math.sin(s.theta), 0, -Math.cos(s.theta)));
      const hit = ray.intersectObject(bodyMesh, false)[0];
      if (!hit) return null;
      const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld).normalize();
      projector.position.copy(hit.point); projector.up.set(0, 1, 0);
      projector.lookAt(hit.point.clone().add(n)); projector.rotateZ(s.rot);
      const [w, h] = dims(s), depth = Math.min(3.6, Math.max(w, h) * 0.7 + 1.0);
      return new DecalGeometry(hit.object, hit.point, projector.rotation.clone(), new THREE.Vector3(w, h, depth));
    });
    if (geo) s.mesh.geometry = geo;
  }
  function addSticker(c, size, theta, y, rot) {
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), stickerMaterial(tex, c._holo));
    const s = { aspect: c.width / c.height, size, theta, y, rot, mesh };
    mesh.renderOrder = ++order; thermos.add(mesh); stickers.push(s); placeSticker(s);
  }
  const loadImg = (src) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src; });
  async function stickerCanvas(file) {
    const [img, m] = await Promise.all([loadImg(`${base}/termo/stickers/${file}.webp`), PLAIN.has(file) ? null : loadImg(`${base}/termo/stickers/${file}.holo.webp`)]);
    const c = cv(img.naturalWidth + 8, img.naturalHeight + 8); c.getContext('2d').drawImage(img, 4, 4);
    if (m) {
      const mc = cv(c.width, c.height), x = mc.getContext('2d');
      x.fillStyle = '#000'; x.fillRect(0, 0, mc.width, mc.height); x.drawImage(m, 4, 4);
      c._holo = mc;
    }
    return c;
  }

  /* ---------- el flask: el cuerpo, la tapa y la bombilla toman nuestros materiales ---------- */
  async function loadFlask() {
    const root = (await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`${base}/termo/models/flask-32oz.glb`)).scene;
    root.updateMatrixWorld(true);
    const infos = [];
    root.traverse((o) => { if (o.isMesh) infos.push({ m: o, box: new THREE.Box3().setFromObject(o) }); });
    const vol = (b) => { const s = b.getSize(new THREE.Vector3()); return s.x * s.y * s.z; };
    const bodyInfo = infos.reduce((a, b) => (vol(b.box) > vol(a.box) ? b : a));
    const bodyOrig = bodyInfo.m.material;
    infos.forEach(({ m }) => { m.material = m === bodyInfo.m ? bodyMat : m.material === bodyOrig ? steelMat : lidMat; });
    /* se centra en el eje, se apoya en y=0 y se escala a un cuerpo de radio 1,9 */
    const bb = bodyInfo.box, c = bb.getCenter(new THREE.Vector3());
    const k = 1.9 / (Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) / 2);
    const holder = new THREE.Group(); holder.add(root);
    holder.scale.setScalar(k); holder.position.set(-c.x * k, -bb.min.y * k, -c.z * k);
    holder.updateMatrixWorld(true);
    const wrap = new THREE.Group(); wrap.rotation.y = FLASK_YAW; wrap.add(holder);
    const top = new THREE.Box3().setFromObject(holder).max.y;
    thermos.add(wrap);
    thermos.position.y = -top / 2;
    bodyMesh = bodyInfo.m;
    const Y = new THREE.Vector3(0, 1, 0);
    const strap = { pts: STRAP.pts.map((q) => new THREE.Vector3(...q).applyAxisAngle(Y, FLASK_YAW)), top: STRAP.top, bar: STRAP.bar };   /* el asa gira junto con el modelo */
    active.attach = () => strap;
  }

  /* ---------- llavero: ranita a crochet ---------- */
  /* ---------- ranita amigurumi: cada pieza se teje por vueltas de punto bajo, con el relieve en la geometría ---------- */
  function crochetPiece(profile, { s = 0.13, depth = 0.4, drift = 0.13, perStitch = 7, perRow = 7, seed = 1, open = false } = {}) {
    /* profile: puntos [r, y] desde el anillo mágico (r = 0) hasta el cierre (r = 0) o el borde abierto */
    const curve = new THREE.CatmullRomCurve3(profile.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
    const L = curve.getLength(), rows = Math.max(2, Math.round(L / s)), h = L / rows;
    const at = (a) => curve.getPointAt(Math.min(1, Math.max(0, a / L)));
    const tan = (a) => curve.getTangentAt(Math.min(1, Math.max(0, a / L)));
    /* puntos por vuelta: lo que cabe en la circunferencia (así se calculan los aumentos y disminuciones) */
    const counts = Array.from({ length: rows }, (_, k) => {
      const r = at((k + 0.5) * h).x;
      return k === 0 && !open ? 6 : Math.max(6, Math.round((2 * Math.PI * r) / (s * 1.06)));
    });
    const nMax = Math.max(...counts), U = nMax * perStitch, V = rows * perRow;
    const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7 + seed * 74.7) * 43758.5453; return x - Math.floor(x); };
    const pos = new Float32Array((U + 1) * (V + 1) * 3), col = new Float32Array((U + 1) * (V + 1) * 3);
    const amp = s * depth;
    /* si la pieza se teje de arriba hacia abajo, la normal y el sentido de las caras se invierten */
    const dirSign = profile[profile.length - 1][1] < profile[0][1] ? -1 : 1;
    for (let vi = 0; vi <= V; vi++) {
      const a = (vi / V) * L, p = at(a), tg = tan(a);
      const nr = tg.y * dirSign, ny = -tg.x * dirSign;   /* normal hacia afuera del perfil */
      const k = Math.min(rows - 1, Math.floor(a / h)), t = a / h - k, n = counts[k];
      const y = t - 0.5;
      for (let ui = 0; ui <= U; ui++) {
        const u = ui / U, th = u * Math.PI * 2;
        /* coordenada dentro del punto; la espiral hace que cada vuelta se corra un poco */
        const sig = u * n + k * drift + y * 0.18;
        const j = ((Math.floor(sig) % n) + n) % n, x = sig - Math.floor(sig) - 0.5;
        /* punto bajo: una fila redondeada (el surco entre vueltas es lo más hondo)
           y encima dos hebras gorditas que forman la V, cada una con sus cabos torcidos */
        const row = Math.sqrt(Math.max(0, 1 - (2 * y) ** 2));
        let strands = 0, ply = 0;
        for (const side of [-1, 1]) {
          const dx = side * 0.36, dl = Math.hypot(dx, 1);
          const px = x - side * 0.03, py = y + 0.5;                 /* desde abajo al centro */
          const along = (px * dx + py) / dl, cross = (px - py * dx) / dl;
          const w = 0.25, q = Math.max(0, 1 - (cross / w) ** 2);
          const sH = Math.sqrt(q) * Math.min(1, along * 3.2 + 0.15) * (1 - 0.35 * Math.max(0, along - 0.75) / 0.35);
          if (sH > strands) { strands = sH; ply = Math.sin((along * 3.1 + side * cross * 1.6 + hash(j, k)) * Math.PI * 2) * q; }
        }
        const gap = Math.pow(Math.max(0, 1 - (2 * x) ** 2), 0.5);      /* separación suave entre puntos vecinos */
        const fuzz = (hash(ui * 1.3 + j, vi * 0.7 + k) - 0.5) * 0.03;
        let hgt = row * (0.18 + 0.82 * strands + 0.07 * ply) * (0.5 + 0.5 * gap) + fuzz * row;
        if (!open || k < rows - 1 || t < 0.6) { /* el borde abierto queda plano para coserlo */ } else hgt *= Math.max(0, (1 - t) / 0.4);
        const d = (hgt - 0.32) * amp * Math.min(1, p.x / (s * 0.6) + 0.15);
        const R = p.x + nr * d, Y = p.y + ny * d;
        const i3 = (vi * (U + 1) + ui) * 3;
        pos[i3] = R * Math.cos(th); pos[i3 + 1] = Y; pos[i3 + 2] = R * Math.sin(th);
        /* color: sombra en surcos y una leve variación de tono por punto, como la lana real */
        const shade = (0.42 + 0.58 * Math.min(1, Math.max(0, hgt))) * (0.94 + 0.12 * hash(j, k + 31));
        col[i3] = col[i3 + 1] = col[i3 + 2] = shade;
      }
    }
    const idx = [];
    for (let vi = 0; vi < V; vi++) for (let ui = 0; ui < U; ui++) {
      const a = vi * (U + 1) + ui, b = a + 1, c = a + U + 1, d = c + 1;
      if (dirSign > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
    }
    let g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx);
    g = mergeVertices(g, 1e-4);
    g.computeVertexNormals();
    return { geometry: g, rows, counts };
  }

  /* hebra de dos cabos torcidos que sigue una curva (bordados y costuras) */
  class Twist extends THREE.Curve {
    constructor(base, frames, r, turns, phase) { super(); Object.assign(this, { base, frames, r, turns, phase }); }
    getPoint(u, out = new THREE.Vector3()) {
      const n = this.frames.normals.length - 1, i = Math.min(n, Math.round(u * n));
      const a = u * this.turns * Math.PI * 2 + this.phase;
      return out.copy(this.base.getPointAt(u))
        .addScaledVector(this.frames.normals[i], Math.cos(a) * this.r)
        .addScaledVector(this.frames.binormals[i], Math.sin(a) * this.r);
    }
  }
  function yarnStrand(points, radius, mat, turnsPerUnit = 22) {
    const base = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    const len = base.getLength(), segs = Math.max(24, Math.round(len * 160));
    const frames = base.computeFrenetFrames(segs, false), g = new THREE.Group();
    for (const ph of [0, Math.PI]) {
      const c = new Twist(base, frames, radius * 0.55, Math.max(1, len * turnsPerUnit), ph);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(c, segs, radius * 0.62, 6, false), mat));
    }
    return g;
  }

  const yarnMat = (color) => new THREE.MeshPhysicalMaterial({
    color, vertexColors: true, roughness: 0.95, metalness: 0, sheen: 1, sheenRoughness: 0.55, sheenColor: new THREE.Color('#ffffff').multiplyScalar(0.35)
  });

  function buildCrochetFrog(color) {
    const frogG = new THREE.Group(), skins = [];
    const skin = yarnMat(color); skins.push(skin);
    const S = 0.12;   /* tamaño de un punto */

    /* cuerpo: se teje desde abajo (anillo mágico) hacia arriba y se rellena; queda achatado y ancho */
    const bodyProf = [[0, 0], [0.34, 0.005], [0.58, 0.05], [0.74, 0.16], [0.8, 0.32], [0.79, 0.48], [0.7, 0.64], [0.52, 0.77], [0.28, 0.85], [0, 0.875]];
    const body = new THREE.Mesh(crochetPiece(bodyProf, { s: S, seed: 3 }).geometry, skin);
    body.position.y = -0.44; body.scale.z = 0.72;   /* menos potito: más plana de adelante hacia atrás */
    frogG.add(body);
    frogG.updateMatrixWorld(true);

    const ray = new THREE.Raycaster();
    /* punto y normal sobre la superficie tejida, mirando desde una dirección */
    /* los puntos sobre el tejido siempre dan lo mismo (el tejido es fijo): vienen precalculados en SURF
       (lanzar ~300 rayos contra el cuerpo tejido tomaba más de un segundo al cargar, y mucho más en el celular) */
    const onSurface = (from, dir) => {
      const key = [from.x, from.y, from.z, dir.x, dir.y, dir.z].map((v) => +v.toFixed(4)).join(',');
      const c = SURF[key];
      if (c !== undefined) return c && { p: new THREE.Vector3(c[0], c[1], c[2]), n: new THREE.Vector3(c[3], c[4], c[5]) };
      ray.set(from, dir.clone().normalize());
      const hit = ray.intersectObject(body, false)[0];
      const out = hit ? { p: hit.point.clone(), n: hit.face.normal.clone().transformDirection(body.matrixWorld) } : null;
      if (globalThis.__surfMiss) globalThis.__surfMiss[key] = out && [...out.p.toArray(), ...out.n.toArray()];
      return out;
    };
    const toward = (target) => onSurface(target.clone().multiplyScalar(3).add(new THREE.Vector3(0, 0, 0)), target.clone().multiplyScalar(-1));

    /* piezas cosidas: se apoyan en la superficie, orientadas con la normal, hundidas un poco */
    const sew = (geo, at, sink, tiltTo, scale = [1, 1, 1]) => {
      const m = new THREE.Mesh(geo, skin);
      const up = at.n.clone();
      if (tiltTo) up.lerp(tiltTo, 0.45).normalize();
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
      m.position.copy(at.p).addScaledVector(up, -sink);
      m.scale.set(...scale);
      frogG.add(m); return m;
    };

    /* bolitas de los ojos: se tejen desde arriba y quedan abiertas abajo para coserlas */
    /* el borde baja y se mete en el cuerpo: así por detrás (donde la espalda se curva) no queda un hueco bajo el ojo */
    const eyeProf = [[0, 0.36], [0.12, 0.345], [0.195, 0.295], [0.235, 0.21], [0.245, 0.1], [0.235, 0], [0.215, -0.1], [0.185, -0.2]];
    const eyeGeo = crochetPiece(eyeProf.map(([r, y]) => [r, y]), { s: S * 0.92, seed: 7, open: true }).geometry;
    const beadMatF = new THREE.MeshPhysicalMaterial({ color: '#070708', roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
    const eyes = [];
    for (const sx of [-1, 1]) {
      const at = toward(new THREE.Vector3(sx * 0.47, 0.9, 0.42));
      const bump = sew(eyeGeo, at, 0.05, new THREE.Vector3(0, 1, 0.25).normalize());
      eyes.push(bump);
      /* ojo de seguridad: media esfera brillante con su arandela escondida */
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), beadMatF);
      const front = new THREE.Vector3(0, 0.3, 1).normalize();
      eye.position.set(0, 0.23, 0.222);
      eye.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), front);
      bump.add(eye);
    }

    /* bracitos y patitas: tubitos cortos tejidos, cerrados en la punta y cosidos por el borde abierto */
    const nubProf = [[0, 0.24], [0.09, 0.225], [0.135, 0.17], [0.14, 0.08], [0.13, 0]];
    const nubGeo = crochetPiece(nubProf, { s: S * 0.85, seed: 11, open: true }).geometry;
    for (const sx of [-1, 1]) {
      const arm = toward(new THREE.Vector3(sx * 0.95, -0.02, 0.45));
      sew(nubGeo, arm, 0.1, new THREE.Vector3(sx * 0.6, -0.55, 0.6).normalize());
      const foot = toward(new THREE.Vector3(sx * 0.5, -0.55, 0.75));
      sew(nubGeo, foot, 0.1, new THREE.Vector3(sx * 0.2, -0.35, 1).normalize(), [1.1, 0.85, 1]);
    }

    /* bordados: mejillas en punto relleno y la boca en hebra negra, siguiendo la superficie */
    const cheekMat = new THREE.MeshStandardMaterial({ color: '#E8915A', roughness: 0.95 });
    const mouthMat = new THREE.MeshStandardMaterial({ color: '#141416', roughness: 0.9 });
    const surf = (x, y, lift) => { const h = onSurface(new THREE.Vector3(x, y, 3), new THREE.Vector3(0, 0, -1)); return h.p.addScaledVector(h.n, lift); };
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const yy = 0.06 + (i - 3) * 0.022, w = 0.09 - Math.abs(i - 3) ** 1.6 * 0.011;
        const cx = sx * 0.5;
        frogG.add(yarnStrand([surf(cx - w, yy + 0.008, 0.01), surf(cx, yy, 0.014), surf(cx + w, yy - 0.008, 0.01)], 0.013, cheekMat, 30));
      }
    }
    /* la hebra va un poco sobre el tejido para que los relieves no se coman un lado de la v */
    /* la hebra se apoya sobre las crestas del tejido (lo más alto alrededor), igual a ambos lados, para que la v quede pareja */
    const zAt = (x, y) => onSurface(new THREE.Vector3(x, y, 3), new THREE.Vector3(0, 0, -1)).p.z;
    const front = (x, y) => {
      let z = -9;
      for (const sx of [x, -x]) for (let dx = -0.03; dx <= 0.031; dx += 0.015) for (let dy = -0.03; dy <= 0.031; dy += 0.015) z = Math.max(z, zAt(sx + dx, y + dy));
      return new THREE.Vector3(x, y, z + 0.008);
    };
    const vTip = front(0, -0.03);
    frogG.add(yarnStrand([front(-0.1, 0.05), front(-0.05, 0.01), vTip], 0.02, mouthMat));
    frogG.add(yarnStrand([front(0.1, 0.05), front(0.05, 0.01), vTip], 0.02, mouthMat));

    /* argollita metálica atornillada arriba, de donde cuelga la cadena */
    const top = onSurface(new THREE.Vector3(0, 3, 0), new THREE.Vector3(0, -1, 0));
    const metal = new THREE.MeshStandardMaterial({ color: '#cfd2d8', metalness: 1, roughness: 0.3 });
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 12), metal);
    pin.position.copy(top.p).add(new THREE.Vector3(0, 0.02, 0)); frogG.add(pin);
    const eyelet = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.024, 10, 28), metal);
    eyelet.position.copy(top.p).add(new THREE.Vector3(0, 0.155, 0)); eyelet.rotation.y = Math.PI / 2; frogG.add(eyelet);

    frogG.userData.skins = skins;
    frogG.userData.hangY = top.p.y + 0.22;   /* dónde pasa el eslabón por la argollita */
    return frogG;
  }

  const metalMat = new THREE.MeshStandardMaterial({ color: '#cfd2d8', metalness: 1, roughness: 0.3 });
  const FROG_COLORS = [['Verde', '#7FB23B'], ['Menta', '#9DD3B2']];
  /* ---------- llavero: física al estilo "spring bones" de los videojuegos ----------
     Verlet con paso fijo + restricciones de distancia resueltas por relajación (Jakobsen, Hitman) y
     choques contra formas simples (una cápsula para la botella), como hacen los sistemas de jiggle/spring bones.
     La argolla se apoya encima del asa y se desliza por ella si la botella se inclina (con roce estático y dinámico); de su fondo cuelgan tiras: eslabones de cadena (se doblan, no se estiran)
     y al final un charm con su peso. Para sumar otro charm: addCharm({ mesh, hangY, radius, links }). */
  const charm = new THREE.Group(); charm.visible = false; scene.add(charm);
  const RING_R = 0.4, WIRE = 0.045;
  let BAR = 0.15, RING_IN = 2 * RING_R - BAR - WIRE;   /* BAR: medio grosor del asa; RING_IN: del centro del asa al fondo de la argolla */
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(RING_R, WIRE, 12, 48), metalMat);
  charm.add(ringMesh);
  const LINK_LEN = 0.3;
  const linkGeo = (() => {
    const pts = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * 0.075, Math.sin(a) * (LINK_LEN * 0.62), 0); });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 36, 0.03, 8, true);
  })();

  /* gravedad real: el termo mide ~9,3 cm de diámetro (radio 1,9), o sea 1 unidad ≈ 2,45 cm y g = 981 / 2,45 ≈ 400 u/s².
     Siempre apunta hacia abajo de la pantalla: la botella no cae, solo lo que cuelga. */
  const GRAV = 400, AIR = 0.9, H = 1 / 480, ITER = 8;   /* roce con el aire (por segundo), paso fijo y pasadas del solver */
  const V3n = () => new THREE.Vector3();
  const ring = { p: V3n(), q: V3n(), A: V3n(), T: new THREE.Vector3(1, 0, 0), axis: new THREE.Vector3(1, 0, 0), s: 0, sv: 0, n: V3n(), hit: false };
  const MU_S = 0.3, MU_K = 0.2;   /* roce de la argolla contra el asa: el estático la deja quieta si la inclinación es poca */
  const strands = [];
  /* el charm es un cuerpo rígido: su argollita, su centro y su base forman una línea que no se dobla.
     Centro y base chocan por separado, así que si la base topa con la botella, el charm se ladea desde la argollita. */
  function addCharm({ mesh, hangY, radius, foot, footRadius, links = 4 }) {
    const n = links + 2;   /* puntos de la cadena + centro + base del charm */
    const st = {
      mesh, links, foot, hangY, p: Array.from({ length: n }, V3n), q: Array.from({ length: n }, V3n),
      inv: [...Array(links).fill(1), 0.25, 0.25], rad: [...Array(links).fill(0.05), radius, footRadius],
      n: Array.from({ length: n }, V3n), hit: Array(n).fill(false),
      linkMeshes: Array.from({ length: links }, () => new THREE.Mesh(linkGeo, metalMat)), face: new THREE.Quaternion()
    };
    charm.add(mesh, ...st.linkMeshes);
    strands.push(st); return st;
  }
  /* distancia exacta (para las partes rígidas) */
  function sameDist(a, b, L, wa, wb) {
    tmp.copy(b).sub(a); const d = tmp.length() || 1e-6;
    const k = (d - L) / d / (wa + wb);
    a.addScaledVector(tmp, wa * k); b.addScaledVector(tmp, -wb * k);
  }
  /* la ranita se teje después de mostrar la botella (tejerla toma un rato, sobre todo en el celular):
     primero aparece el termo y la ranita se cuelga un momento después */
  function armarRanita() {
    const frog = buildCrochetFrog(FROG_COLORS[0][1]);
    addCharm({ mesh: frog, hangY: frog.userData.hangY, radius: 0.46, foot: 0.32, footRadius: 0.36, links: 4 });
    refreshCharm();
  }

  const tmp = V3n(), tmp2 = V3n(), tmp3 = V3n(), invM = new THREE.Matrix4(), outW = new THREE.Vector3(0, 0, 1);
  const anchorLocal = () => (active.attach && active.attach()) || null;
  let strapPrev = [], strapNow = [], strapStep = [], strapLen = 0;
  /* el asa (en coordenadas del termo) pasada al mundo en este cuadro */
  function strapWorld(out) {
    const a = anchorLocal(); if (!a) return false;
    grab.updateMatrixWorld(true);
    while (out.length < a.pts.length) out.push(V3n());
    out.length = a.pts.length;
    a.pts.forEach((p, i) => out[i].copy(p).applyMatrix4(thermos.matrixWorld));
    const mid = a.pts[a.pts.length >> 1];
    tmp.set(mid.x, 0, mid.z).normalize(); if (tmp.lengthSq() < 0.5) tmp.set(0, 0, 1);
    outW.copy(tmp).transformDirection(thermos.matrixWorld);
    return true;
  }
  /* punto y dirección del asa a una distancia s medida a lo largo de ella */
  function strapAt(pts, s, outA, outT) {
    let acc = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const L = pts[i].distanceTo(pts[i + 1]);
      if (s <= acc + L || i === pts.length - 2) {
        const u = Math.min(1, Math.max(0, (s - acc) / L));
        outA.copy(pts[i]).lerp(pts[i + 1], u); outT.copy(pts[i + 1]).sub(pts[i]).normalize(); return;
      }
      acc += L;
    }
  }
  const lengthOf = (pts) => pts.reduce((t, p, i) => (i ? t + p.distanceTo(pts[i - 1]) : 0), 0);
  /* la botella como una cápsula (cuerpo redondeado arriba y abajo): las normales son suaves y nada se queda pegado de lado */
  let capTop = 10;
  function collide(p, q, rad, nOut) {
    tmp.copy(p).applyMatrix4(invM);
    const R = 2.0 + rad, y0 = 1.0, y1 = capTop - 1.0;
    const cy = Math.min(y1, Math.max(y0, tmp.y));
    let dx = tmp.x, dy = tmp.y - cy, dz = tmp.z, d = Math.hypot(dx, dy, dz);
    if (d >= R) return false;
    if (d < 1e-5) { dx = 0; dy = 0; dz = 1; d = 1; }
    const k = R / d; tmp.set(dx * k, cy + dy * k, dz * k);
    tmp.applyMatrix4(thermos.matrixWorld).sub(p);   /* se corrige por proyección, sin inventar velocidad */
    p.add(tmp); q.add(tmp);
    nOut.set(dx, dy, dz).normalize().transformDirection(thermos.matrixWorld);
    return true;
  }
  /* al tocar la botella: no rebota hacia adentro y pierde un poco de velocidad al deslizar (una vez por paso) */
  function friction(p, q, n) {
    const v = tmp.copy(p).sub(q), vn = v.dot(n);
    const vt = tmp2.copy(v).addScaledVector(n, -vn).multiplyScalar(0.96);
    q.copy(p).sub(vt).addScaledVector(n, -Math.max(0, vn));
  }
  /* restricción de cadena: los puntos no se alejan más que el largo, pero sí se pueden acercar (se dobla) */
  function maxDist(a, b, L, wa, wb) {
    tmp.copy(b).sub(a); const d = tmp.length();
    if (d <= L || wa + wb === 0) return;
    const k = (d - L) / d / (wa + wb);
    a.addScaledVector(tmp, wa * k); b.addScaledVector(tmp, -wb * k);
  }
  function integrate(p, q) {
    const damp = 1 - AIR * H;
    const vx = (p.x - q.x) * damp, vy = (p.y - q.y) * damp, vz = (p.z - q.z) * damp;
    q.copy(p); p.x += vx; p.y += vy - GRAV * H * H; p.z += vz;
  }
  function substep(f) {
    strapNow.forEach((v, i) => strapStep[i].copy(strapPrev[i]).lerp(v, f));
    /* la argolla corre por el asa: avanza hacia donde cuelga, con roce estático y dinámico, y se frena en los extremos */
    strapAt(strapStep, ring.s, ring.A, ring.T);
    const dh = tmp.copy(ring.p).sub(ring.A), dl = dh.length();
    if (dl > 1e-4) {
      const gt = dh.dot(ring.T) / dl, gn = Math.sqrt(Math.max(0, 1 - gt * gt));
      if (Math.abs(ring.sv) < 0.05 && Math.abs(gt) < MU_S * gn) ring.sv = 0;
      else {
        const dir = Math.abs(ring.sv) > 1e-4 ? Math.sign(ring.sv) : Math.sign(gt);
        ring.sv += H * GRAV * 0.5 * (gt - dir * MU_K * gn);
        if (Math.sign(ring.sv) !== dir && Math.abs(gt) < MU_S * gn) ring.sv = 0;
      }
    }
    ring.s += ring.sv * H;
    const sMin = 0.3, sMax = strapLen - 0.3;
    if (ring.s < sMin) { ring.s = sMin; ring.sv = 0; } else if (ring.s > sMax) { ring.s = sMax; ring.sv = 0; }
    strapAt(strapStep, ring.s, ring.A, ring.T);
    integrate(ring.p, ring.q);
    strands.forEach((st) => st.p.forEach((p, i) => integrate(p, st.q[i])));
    ring.hit = false; strands.forEach((st) => st.hit.fill(false));
    for (let it = 0; it < ITER; it++) {
      /* argolla: su fondo no se aleja del asa más que su tamaño, y se ladea hasta un límite (el asa la atraviesa) */
      tmp.copy(ring.p).sub(ring.A);
      const along = tmp.dot(ring.T), lim = 0.6 * tmp.length();
      if (Math.abs(along) > lim) tmp.addScaledVector(ring.T, Math.sign(along) * lim - along);
      if (tmp.length() > RING_IN) tmp.setLength(RING_IN);
      ring.p.copy(ring.A).add(tmp);
      strands.forEach((st) => {
        const P = st.p, L = st.links, w = st.inv;
        let prev = ring.p, wPrev = 0.5;
        for (let i = 0; i < L; i++) { maxDist(prev, P[i], LINK_LEN, wPrev, w[i]); prev = P[i]; wPrev = w[i]; }
        /* charm rígido: argollita–centro, centro–base y argollita–base */
        sameDist(P[L - 1], P[L], st.hangY, w[L - 1], w[L]);
        sameDist(P[L], P[L + 1], st.foot, w[L], w[L + 1]);
        sameDist(P[L - 1], P[L + 1], st.hangY + st.foot, w[L - 1], w[L + 1]);
      });
      if (collide(ring.p, ring.q, 0.05, ring.n)) ring.hit = true;
      strands.forEach((st) => st.p.forEach((p, i) => { if (collide(p, st.q[i], st.rad[i], st.n[i])) st.hit[i] = true; }));
    }
    if (ring.hit) friction(ring.p, ring.q, ring.n);
    strands.forEach((st) => st.p.forEach((p, i) => { if (st.hit[i]) friction(p, st.q[i], st.n[i]); }));
  }
  let needReset = false, acc = 0;
  function stepCharm(dt) {
    if (!charm.visible) return;
    /* se acomoda con la pose que la botella tiene en este cuadro, para no partir con un tirón */
    if (needReset) { needReset = false; resetCharm(); return; }
    if (!strapWorld(strapNow)) return;
    if (strapPrev.length !== strapNow.length) strapPrev = strapNow.map((v) => v.clone());
    invM.copy(thermos.matrixWorld).invert();
    /* paso fijo ("fix your timestep"): la física no cambia si el celular va a 30 o a 120 cuadros por segundo */
    acc += Math.min(dt, 0.1);
    const n = Math.min(64, Math.floor(acc / H)); acc -= n * H; if (acc > H) acc = 0;
    for (let s = 0; s < n; s++) substep((s + 1) / n);
    strapNow.forEach((v, i) => strapPrev[i].copy(v));
    placeCharm(dt);
  }
  const bas = new THREE.Matrix4(), Z = new THREE.Vector3(0, 0, 1), tq = new THREE.Quaternion();
  const TWIST_K = 14, TWIST_C = 1.6;   /* resorte de torsión de la cadena (oscila un par de veces antes de calmarse) */
  function orient(mesh, a, b, hint) {
    const dir = tmp2.copy(b).sub(a); if (dir.lengthSq() < 1e-8) dir.set(0, -1, 0); dir.normalize();
    const z = tmp3.copy(hint).addScaledVector(dir, -hint.dot(dir));
    if (z.lengthSq() < 1e-6) z.set(1, 0, 0).addScaledVector(dir, -dir.x);
    z.normalize();
    bas.makeBasis(tmp.crossVectors(dir, z), dir, z); mesh.quaternion.setFromRotationMatrix(bas);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
  }
  function placeCharm(dt) {
    /* argolla: el asa la atraviesa, así que su eje queda casi en la dirección de la barra */
    const d = tmp.copy(ring.p).sub(ring.A); if (d.lengthSq() < 1e-8) d.set(0, -1, 0); d.normalize();
    const ax = tmp2.copy(ring.T).addScaledVector(d, -ring.T.dot(d));
    if (ax.lengthSq() > 1e-6) ring.axis.lerp(ax.normalize(), 0.5).normalize();
    ringMesh.quaternion.setFromUnitVectors(Z, ring.axis);
    ringMesh.position.copy(ring.A).addScaledVector(d, RING_R - BAR - WIRE);   /* apoyada encima del asa, no metida en ella */
    const ringBottom = V3n().copy(ring.A).addScaledVector(d, RING_IN);
    strands.forEach((st) => {
      let prev = ringBottom, hint = ring.axis.clone();
      st.linkMeshes.forEach((m, i) => {
        orient(m, prev, st.p[i], hint);
        hint = V3n().crossVectors(V3n().copy(st.p[i]).sub(prev), hint).normalize();   /* cada eslabón gira 90° respecto del anterior */
        prev = st.p[i];
      });
      /* el charm cuelga desde su argollita: el "arriba" lo manda la cadena; hacia dónde mira, con algo de atraso */
      const L = st.links, last = st.p[L], up = V3n().copy(st.p[L - 1]).sub(st.p[L + 1]).normalize();
      /* giro sobre su propio eje, con inercia: la cadena hace de resorte de torsión suave hacia una posición de reposo
         que va pegada a la botella (al frente de la botella y un poco hacia afuera). Si giras la botella, la ranita la sigue
         con atraso y se pasa un poco; si está apoyada en la botella, la espalda tiende a quedar contra ella. */
      const rest = V3n().set(Math.sin(-spin.rotation.y), 0, Math.cos(-spin.rotation.y)).transformDirection(thermos.matrixWorld).multiplyScalar(0.7).addScaledVector(outW, 0.3);
      if (st.hit[L] || st.hit[L + 1]) rest.normalize().lerp(st.hit[L + 1] ? st.n[L + 1] : st.n[L], 0.6);
      rest.addScaledVector(up, -rest.dot(up)).normalize();
      if (!st.dir) { st.dir = rest.clone(); st.w = 0; }
      st.dir.addScaledVector(up, -st.dir.dot(up)).normalize();
      const err = Math.atan2(V3n().crossVectors(st.dir, rest).dot(up), st.dir.dot(rest));
      const h = Math.min(dt, 1 / 30);
      st.w += (TWIST_K * err - TWIST_C * st.w) * h;
      st.dir.applyAxisAngle(up, st.w * h);
      bas.makeBasis(V3n().crossVectors(up, st.dir), up, st.dir); st.face.setFromRotationMatrix(bas);
      st.mesh.quaternion.copy(st.face); st.mesh.position.copy(last);
    });
  }
  function resetCharm() {
    if (!strapWorld(strapNow)) return;
    const a = anchorLocal();
    BAR = a.bar; RING_IN = 2 * RING_R - BAR - WIRE; capTop = a.top; acc = 0;
    strapPrev = strapNow.map((v) => v.clone()); strapStep = strapNow.map((v) => v.clone());
    strapLen = lengthOf(strapNow); ring.s = strapLen / 2; ring.sv = 0;
    strapAt(strapNow, ring.s, ring.A, ring.T);
    invM.copy(thermos.matrixWorld).invert();
    ring.p.copy(ring.A).add(V3n().set(0, -RING_IN, 0)); ring.q.copy(ring.p);
    strands.forEach((st, k) => {
      let y = ring.p.y;
      const lens = [...Array(st.links).fill(LINK_LEN), st.hangY, st.foot];
      st.p.forEach((p, i) => { y -= lens[i]; p.set(ring.p.x + k * 0.05, y, ring.p.z).addScaledVector(outW, 0.5); st.q[i].copy(p); });
      st.face.identity(); st.dir = null; st.w = 0;
    });
    for (let i = 0; i < 960; i++) substep(1);   /* 2 segundos para que se asiente colgando antes de mostrarse */
    placeCharm(1);
  }
  let charmOn = true;
  function refreshCharm() {
    const ok = !!anchorLocal(), on = charmOn && ok;
    charm.visible = on;
    if (on) needReset = true;
  }

  /* ---------- girar con el dedo o el mouse ---------- */
  /* pose inicial (Panchy, dic 2026): un poco girada respecto al frente con que se pegan los stickers, con R 2.0 al centro.
     Va en el giro de la persona (view.yaw) y no en spin, porque los stickers se ubican respecto a la cámara al armarse */
  const YAW_INICIAL = 0.33;
  const TURN = 0.009, TILT_MAX = 0.42, view = { yaw: YAW_INICIAL, tilt: 0 }, vel = { yaw: 0 };
  let drag = null, back = null;
  const rubber = (x) => (Math.abs(x) <= TILT_MAX ? x : Math.sign(x) * (TILT_MAX + (Math.abs(x) - TILT_MAX) * 0.25));
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  /* solo se agarra si el dedo o el mouse está sobre la botella o la ranita; tocar el fondo no hace nada */
  const hitRay = new THREE.Raycaster(), hitNdc = new THREE.Vector2();
  function onBottle(e) {
    const r = canvas.getBoundingClientRect();
    hitNdc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    hitRay.setFromCamera(hitNdc, camera);
    return hitRay.intersectObjects([thermos, charm], true).some((h) => h.object.visible);
  }
  const onDown = (e) => {
    if (!onBottle(e)) return;
    /* con el dedo se espera a ver hacia dónde va: si es hacia arriba o abajo, es scroll de la página */
    drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), touch: e.pointerType !== 'mouse', pending: e.pointerType !== 'mouse', id: e.pointerId };
    if (!drag.pending) start(e);
  };
  const start = (e) => { onGrab(); drag.pending = false; vel.yaw = 0; back = null; try { host.setPointerCapture(drag.id); } catch (_) {} host.style.cursor = 'grabbing'; };
  const onMove = (e) => {
    if (!drag) { if (e.pointerType === 'mouse') host.style.cursor = onBottle(e) ? 'grab' : ''; return; }
    if (drag.pending) {
      const ax = Math.abs(e.clientX - drag.x0), ay = Math.abs(e.clientY - drag.y0);
      if (Math.max(ax, ay) < 8) return;
      if (ay > ax) { drag = null; return; }   /* vertical: se deja el scroll a la página */
      start(e); drag.x = e.clientX; drag.y = e.clientY; return;
    }
    const now = performance.now(), dts = Math.max(0.008, (now - drag.t) / 1000);
    const dx = e.clientX - drag.x, dy = drag.touch ? 0 : e.clientY - drag.y;   /* con el dedo no se inclina (compite con el scroll) */
    view.yaw += dx * TURN;
    view.tilt = Math.max(-TILT_MAX * 1.25, Math.min(TILT_MAX * 1.25, rubber(view.tilt + dy * TURN)));
    vel.yaw += ((dx * TURN) / dts - vel.yaw) * 0.5;
    Object.assign(drag, { x: e.clientX, y: e.clientY, t: now });
  };
  const onUp = () => { if (!drag) return; if (performance.now() - drag.t > 90) vel.yaw = 0; drag = null; host.style.cursor = ''; };
  host.addEventListener('pointerdown', onDown);
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerup', onUp);
  host.addEventListener('pointercancel', onUp);
  const eView = new THREE.Euler(0, 0, 0, 'XYZ');
  function stepGrab(dt) {
    if (!drag) {
      vel.yaw = Math.max(-9, Math.min(9, vel.yaw));
      view.yaw += vel.yaw * dt; vel.yaw *= Math.exp(-dt * 4);   /* sigue un poquito y se frena */
      if (!back && Math.abs(view.tilt) > 0.001) back = { from: view.tilt, t: 0, dur: 0.45 + 0.35 * Math.min(1, Math.abs(view.tilt) / TILT_MAX) };
      if (back) { back.t += dt; const k = Math.min(1, back.t / back.dur); view.tilt = back.from * (1 - easeInOut(k)); if (k >= 1) { view.tilt = 0; back = null; } }
    }
    grab.quaternion.setFromEuler(eView.set(view.tilt, view.yaw, 0));
  }

  /* ---------- tamaño y bucle ---------- */
  function resize() {
    const cw = host.clientWidth, ch = host.clientHeight;
    if (!cw || !ch) return;
    const w = cw * (1 + 2 * BLEED.x), h = ch * (1 + 2 * BLEED.y);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    /* la botella ocupa la columna, no todo el canvas: la distancia se calcula para el tamaño de la columna */
    const tv = Math.tan(THREE.MathUtils.degToRad(15));
    camera.position.setLength(Math.max((6.9 * h) / ch / tv, (4.2 * w) / cw / (tv * camera.aspect)));
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  const clock = new THREE.Clock();
  let t = 0;
  /* solo anima mientras se ve en pantalla */
  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; clock.getDelta(); }); io.observe(host);
  renderer.setAnimationLoop(() => {
    if (!visible || !mostrando) return;
    const dt = Math.min(clock.getDelta(), 0.05); t += dt;
    rig.position.set(0, reduced ? 0 : 0.22 * Math.sin(t * 0.9), 0);
    stepGrab(dt);
    stepCharm(dt);
    updateHoloLight();
    renderer.render(scene, camera);
  });

  /* ---------- armar: flask y stickers (la ranita, después de mostrarse) ---------- */
  /* Todo esto corre desde que abre la página, mientras entra el texto, pero cediéndole el hilo al navegador entre
     pasos para no trabar las palabras; los shaders se compilan sin bloquear y las texturas se suben de a una.
     Cuando termina avisa (onReady) y espera: no se dibuja hasta que el hero llama a mostrar(). */
  const libre = () => new Promise((ok) => (globalThis.scheduler?.yield ? globalThis.scheduler.yield().then(ok) : setTimeout(ok, 0)));
  (async () => {
    await loadFlask();
    if (!alive) return;
    await libre();
    const canvases = await Promise.all(START.map(([f]) => stickerCanvas(f).catch(() => null)));
    if (!alive) return;
    scene.updateMatrixWorld(true);
    /* frente = hacia la cámara, en coordenadas del termo */
    const p = thermos.worldToLocal(camera.position.clone()), f0 = Math.atan2(p.x, p.z);
    for (let i = 0; i < START.length; i++) {
      const [, size, th, y, rot] = START[i];
      if (canvases[i]) addSticker(canvases[i], size, f0 + th, y, rot);
      await libre();
      if (!alive) return;
    }
    applyLab();
    await libre();
    try { await renderer.compileAsync(scene, camera); } catch (_) { /* sin compileAsync: se compila al primer dibujo */ }
    if (!alive) return;
    for (const s of stickers) { try { renderer.initTexture(s.mesh.material.map || s.mesh.material.uniforms?.map?.value); } catch (_) {} await libre(); if (!alive) return; }
    renderer.render(scene, camera);   /* primer dibujo ya, sin que se vea: sube la geometría y deja todo caliente */
    onReady();
  })().catch(() => { if (alive) onError(); });   /* sin modelo no hay botella: el hero deja la foto fija */

  /* el hero lo llama cuando el texto ya terminó de entrar: de ahí en adelante flota y se puede girar */
  function mostrar() {
    if (mostrando) return;
    mostrando = true; clock.getDelta();
    /* la ranita se teje un poco después, para no trabar el fade de la botella (pedido de Panchy, dic 2026) */
    setTimeout(() => { if (alive && !ranitaLista) { ranitaLista = true; armarRanita(); } }, 1000);
  }

  const desmontar = () => {
    alive = false;
    renderer.setAnimationLoop(null);
    ro.disconnect(); io.disconnect();
    host.removeEventListener('pointerdown', onDown); host.removeEventListener('pointermove', onMove);
    host.removeEventListener('pointerup', onUp); host.removeEventListener('pointercancel', onUp);
    host.style.touchAction = ''; host.style.cursor = '';
    scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach((m) => { m.map?.dispose(); m.dispose(); }); } });
    pmrem.dispose(); renderer.dispose(); canvas.remove();
  };
  desmontar.mostrar = mostrar;
  return desmontar;
}
