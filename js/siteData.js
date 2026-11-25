// Site Coordinates & Constants
const SITE_CENTER = [102.98978, 1.85592];

// Site Perimeter Boundary Polygon (retention pond left out at the client's request)
const siteBoundaryGeoJSON = {
  'type': 'Feature',
  'geometry': {
    'type': 'Polygon',
    'coordinates': [[
      [102.989938163, 1.859029728],
      [102.990014350, 1.858952969],
      [102.990776031, 1.858928321],
      [102.99072484,  1.857212693],
      [102.990056334, 1.855811678],
      [102.990636775, 1.855565403],
      [102.990378518, 1.853795241],
      [102.989983312, 1.85385371],
      [102.989895199, 1.853032935],
      [102.988468443, 1.853176667],
      [102.988849956, 1.856771299],
      [102.989938163, 1.859029728]
    ]]
  }
};

// Land plots. Colours are set per type in css/styles.css (--type-a ... --type-e).
const plotsGeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989226992, 1.854612915], [102.989186248, 1.854229026], [102.989065578, 1.85413038], [102.988738465, 1.854163333], [102.988753298, 1.854303082], [102.988589858, 1.854320643], [102.988627711, 1.854677304], [102.989226992, 1.854612915]]]
      },
      "properties": { "lot": "05 (Future Phase)", "type": "Type C - Detached", "sqft": "35,903 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989250263, 1.854832176], [102.989226992, 1.854612915], [102.988627711, 1.854677304], [102.988650983, 1.854896566], [102.989250263, 1.854832176]]]
      },
      "properties": { "lot": "06", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "7,975 sq.ft." }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989273534, 1.855051437], [102.989250263, 1.854832176], [102.988650983, 1.854896566], [102.988674254, 1.855115827], [102.989273534, 1.855051437]]]
      },
      "properties": { "lot": "07", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "7,975 sq.ft." }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989296806, 1.855270699], [102.989273534, 1.855051437], [102.988674254, 1.855115827], [102.988697525, 1.855335088], [102.989296806, 1.855270699]]]
      },
      "properties": { "lot": "08", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "7,975 sq.ft." }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989320077, 1.85548996], [102.989296806, 1.855270699], [102.988697525, 1.855335088], [102.988720796, 1.85555435], [102.989320077, 1.85548996]]]
      },
      "properties": { "lot": "09", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "7,975 sq.ft." }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989343348, 1.855709222], [102.989320077, 1.85548996], [102.988720796, 1.85555435], [102.988744067, 1.855773611], [102.989343348, 1.855709222]]]
      },
      "properties": { "lot": "10 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.98936619, 1.855928483], [102.989343348, 1.855709222], [102.988744067, 1.855773611], [102.988767338, 1.855992873], [102.98936619, 1.855928483]]]
      },
      "properties": { "lot": "11 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.98938989, 1.856147745], [102.98936619, 1.855928483], [102.988767338, 1.855992873], [102.988790609, 1.856212134], [102.98938989, 1.856147745]]]
      },
      "properties": { "lot": "12 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989413162, 1.856367006], [102.98938989, 1.856147745], [102.988790609, 1.856212134], [102.98881388, 1.856431396], [102.989413162, 1.856367006]]]
      },
      "properties": { "lot": "13 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989437275, 1.856594204], [102.989413162, 1.856367006], [102.98881388, 1.856431396], [102.988849956, 1.856771299], [102.988889045, 1.856852623], [102.989437275, 1.856594204]]]
      },
      "properties": { "lot": "13A (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "26,079 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989527031, 1.856787124], [102.989437275, 1.856594204], [102.988889045, 1.856852623], [102.988984462, 1.857051135], [102.989527031, 1.856787124]]]
      },
      "properties": { "lot": "15 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,605 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989622448, 1.856985636], [102.989527031, 1.856787124], [102.988984462, 1.857051135], [102.989079879, 1.857249647], [102.989622448, 1.856985636]]]
      },
      "properties": { "lot": "16 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989717865, 1.857184148], [102.989622448, 1.856985636], [102.989079879, 1.857249647], [102.989175296, 1.857448159], [102.989717865, 1.857184148]]]
      },
      "properties": { "lot": "17 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989813282, 1.85738266], [102.989717865, 1.857184148], [102.989175296, 1.857448159], [102.989270712, 1.857646672], [102.989813282, 1.85738266]]]
      },
      "properties": { "lot": "18 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989908699, 1.857581173], [102.989813282, 1.85738266], [102.989270712, 1.857646672], [102.989366129, 1.857845184], [102.989908699, 1.857581173]]]
      },
      "properties": { "lot": "19 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.990004116, 1.857779685], [102.989908699, 1.857581173], [102.989366129, 1.857845184], [102.989461546, 1.858043696], [102.990004116, 1.857779685]]]
      },
      "properties": { "lot": "20 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,600 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.99003814, 1.857850469], [102.990004116, 1.857779685], [102.989461546, 1.858043696], [102.989556963, 1.858242208], [102.990042873, 1.858005767], [102.99003814, 1.857850469]]]
      },
      "properties": { "lot": "21 (Future Phase)", "type": "Type E - Semi-Detached", "sqft": "17,009 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.990042873, 1.858005767], [102.989556963, 1.858242208], [102.989700164, 1.858540133], [102.989921912, 1.858533291], [102.990058822, 1.858529067], [102.990042873, 1.858005767]]]
      },
      "properties": { "lot": "22 (Future Phase)", "type": "Type B - Detached", "sqft": "24,267 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989366159, 1.854210902], [102.989401423, 1.854543162], [102.990044462, 1.85447407], [102.989986986, 1.854037042], [102.989463558, 1.854090287], [102.989366159, 1.854210902]]]
      },
      "properties": { "lot": "33A (Future Phase)", "type": "Type D - Detached", "sqft": "37,078 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.990518653, 1.854755763], [102.990506312, 1.854671178], [102.990404777, 1.853975231], [102.989986986, 1.854037042], [102.990044462, 1.85447407], [102.990079369, 1.854802962], [102.990518653, 1.854755763]]]
      },
      "properties": { "lot": "35 (Future Phase)", "type": "Type A - Detached", "sqft": "44,063 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989401423, 1.854543162], [102.98943633, 1.854872054], [102.990079369, 1.854802962], [102.990044462, 1.85447407], [102.989401423, 1.854543162]]]
      },
      "properties": { "lot": "33 (Future Phase)", "type": "Type D - Detached", "sqft": "28,328 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.98943633, 1.854872054], [102.989479964, 1.855283169], [102.99057838, 1.855165149], [102.990518653, 1.854755763], [102.990079369, 1.854802962], [102.98943633, 1.854872054]]]
      },
      "properties": { "lot": "32 (Future Phase)", "type": "Type D - Detached", "sqft": "60,042 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989479964, 1.855283169], [102.989533196, 1.855784726], [102.989669396, 1.855770092], [102.989678123, 1.855852315], [102.990056334, 1.855811678], [102.990636775, 1.855565403], [102.99057838, 1.855165149], [102.989479964, 1.855283169]]]
      },
      "properties": { "lot": "31 (Future Phase)", "type": "Type D - Detached", "sqft": "77,892 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989550649, 1.855949172], [102.989616604, 1.856555634], [102.990263595, 1.856246043], [102.990056334, 1.855811678], [102.989678123, 1.855852315], [102.98968685, 1.855934538], [102.989550649, 1.855949172]]]
      },
      "properties": { "lot": "30 (Future Phase)", "type": "Type C - Detached", "sqft": "45,385 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989616604, 1.856555634], [102.989773694, 1.856882456], [102.99041773, 1.856569071], [102.990263595, 1.856246043], [102.989616604, 1.856555634]]]
      },
      "properties": { "lot": "29 (Future Phase)", "type": "Type C - Detached", "sqft": "33,973 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989773694, 1.856882456], [102.989928747, 1.857205038], [102.990571866, 1.8568921], [102.99041773, 1.856569071], [102.989773694, 1.856882456]]]
      },
      "properties": { "lot": "28 (Future Phase)", "type": "Type C - Detached", "sqft": "33,924 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989928747, 1.857205038], [102.9900838, 1.85752762], [102.990724885, 1.857214171], [102.990571866, 1.8568921], [102.989928747, 1.857205038]]]
      },
      "properties": { "lot": "27 (Future Phase)", "type": "Type C - Detached", "sqft": "33,876 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.9900838, 1.85752762], [102.990217681, 1.857806156], [102.990219647, 1.857870683], [102.990744401, 1.857854492], [102.990724885, 1.857214171], [102.9900838, 1.85752762]]]
      },
      "properties": { "lot": "26 (Future Phase)", "type": "Type C - Detached", "sqft": "39,054 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.990219647, 1.857870683], [102.990230563, 1.858228841], [102.990755317, 1.858212649], [102.990744401, 1.857854492], [102.990219647, 1.857870683]]]
      },
      "properties": { "lot": "25 (Future Phase)", "type": "Type C - Detached", "sqft": "24,913 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.990230563, 1.858228841], [102.99024148, 1.858586998], [102.990766234, 1.858570807], [102.990755317, 1.858212649], [102.990230563, 1.858228841]]]
      },
      "properties": { "lot": "23A (Future Phase)", "type": "Type C - Detached", "sqft": "24,913 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.99024148, 1.858586998], [102.990252396, 1.858945155], [102.99077715, 1.858928964], [102.990766234, 1.858570807], [102.99024148, 1.858586998]]]
      },
      "properties": { "lot": "23 (Future Phase)", "type": "Type C - Detached", "sqft": "24,913 sq.ft.", "builtup": "TBA" }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.988822741, 1.853140975], [102.988468443, 1.853176667], [102.988555711, 1.853998915], [102.988904618, 1.853963766], [102.988822741, 1.853140975]]]
      },
      "properties": { "lot": "03A", "type": "Type A - Detached", "sqft": "38,696 sq.ft.", "builtup": "19,608 sq.ft." }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989171647, 1.853105826], [102.988822741, 1.853140975], [102.988904618, 1.853963766], [102.989253524, 1.853928617], [102.989171647, 1.853105826]]]
      },
      "properties": { "lot": "03", "type": "Type A - Detached", "sqft": "38,400 sq.ft.", "builtup": "19,608 sq.ft." }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989520554, 1.853070677], [102.989171647, 1.853105826], [102.989253524, 1.853928617], [102.989602431, 1.853893468], [102.989520554, 1.853070677]]]
      },
      "properties": { "lot": "02", "type": "Type A - Detached", "sqft": "38,400 sq.ft.", "builtup": "19,608 sq.ft." }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[102.989983312, 1.85385371], [102.989895199, 1.853032935], [102.989520554, 1.853070677], [102.989602431, 1.853893468], [102.989983312, 1.85385371]]]
      },
      "properties": { "lot": "01", "type": "Type A - Detached", "sqft": "41,581 sq.ft.", "builtup": "19,608 sq.ft." }
    }
  ]
};

// Regional Landmarks Array
const regionalLandmarks = [
  { id: 'kl', name: 'Kuala Lumpur', dist: '~230 km | via PLUS Highway', coords: [101.6869, 3.1390] },
  { id: 'sg', name: 'Singapore (Tuas)', dist: '~140 km | via PLUS Highway', coords: [103.6368, 1.3200] },
  { id: 'plus', name: 'Ayer Hitam PLUS Interchange', dist: '~20 Mins Drive', coords: [103.1808, 1.9180] },
  { id: 'bpmall', name: 'BP Mall / Commercial District', dist: '~6 Mins Drive', coords: [102.9631, 1.8570] },
  { id: 'jb', name: 'Johor Bahru (JB)', dist: '~110 km | 1.5 hrs via PLUS', coords: [103.7618, 1.4927] }
];