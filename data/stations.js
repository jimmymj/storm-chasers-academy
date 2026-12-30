// Storm Chasers Academy — Authentic 10-Station NCSO Division A Tournament Simulator
// Hard-Coded Official Constraints:
// - Team Format: Up to 2 students per team (Partner A & Partner B Co-Op Prompts)
// - Total Time Limit: 50 minutes maximum (10 Stations × 5 minutes each)
// - Allowed Materials: Writing instruments only (Tournament No-Notes Mode)
// - Station Mechanics: Strictly locked forward/backward until station timer ends (unlockable in Coach Practice Mode)
// - Scoring & Tie-Breakers: High score wins; designated Star Tie-Breaker questions test deeper scientific reasoning

export const TOURNAMENT_RULES = {
  event: "NCSO Division A: Storm Chasers",
  alignment: "NC Essential Standards ESS.5.1",
  maxTeamSize: 2,
  totalMinutes: 50,
  stationCount: 10,
  minutesPerStation: 5,
  allowedMaterials: "Writing instruments only (pencils/pens). No notes, binders, calculators, or electronic devices during official competition.",
  rotationRule: "Strict station rotation: teams CANNOT move ahead, CANNOT return to previous stations, and CANNOT switch stations until time is called—even if a station is empty.",
  source_ref: "NCSO Rules"
};

export const TOURNAMENT_STATIONS = [
  {
    stationNum: 1,
    title: "Storm ID & Official NWS Thresholds",
    durationSec: 300,
    topicIds: [1, 2],
    partnerPrompt: {
      partnerA: "Partner A reads the weather clues and checks the official NWS numbers (wind speed, hail size, visibility, duration).",
      partnerB: "Partner B double-checks whether a storm meets the exact Severe Thunderstorm or Blizzard threshold before locking the answer."
    },
    visualKey: "station-thresholds",
    questions: [
      {
        id: "s1q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [2],
        source_ref: "NOAA/NWS",
        prompt: "A summer thunderstorm drops heavy rain, frequent lightning, dime-sized hail (0.7 inches), and wind gusts of 42 mph. Does it meet official NWS criteria for a Severe Thunderstorm Warning?",
        options: [
          "Yes, because every thunderstorm with lightning is classified as severe",
          "No, because gusts are below 58 mph, hail is under 1 inch, and no tornado is present",
          "Yes, because rain fell for more than 10 minutes",
          "Yes, because dime-sized hail is larger than a quarter"
        ],
        answer: 1,
        hints: [
          "Think about the 3 official NWS triggers for a Severe Thunderstorm.",
          "Check wind speed (≥ 58 mph), hail diameter (≥ 1 inch / quarter-sized), and tornado presence.",
          "42 mph < 58 mph and 0.7 in < 1.0 in. Remember: lightning is in ALL thunderstorms, so lightning alone does not trigger a Severe Thunderstorm Warning!"
        ],
        explanation: {
          understand: "We are testing whether a thunderstorm meets official NWS 'Severe' criteria.",
          model: "NWS Severe Thunderstorm criteria require AT LEAST ONE: wind gusts ≥ 58 mph, hail ≥ 1 inch (quarter size), or a tornado.",
          solve: "Here: 42 mph < 58 mph; 0.7 in < 1.0 in; no tornado. Lightning occurs in ALL thunderstorms, so it is dangerous (go indoors!) but not a standalone severe criterion.",
          verify: "Therefore, it is NOT officially classified as a Severe Thunderstorm."
        }
      },
      {
        id: "s1q2",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [1, 2],
        source_ref: "NOAA/NWS",
        prompt: "A winter storm in Boone, NC brings sustained 38 mph winds and heavy blowing snow that keeps visibility at 1/8 mile for 4 consecutive hours. Which NWS event is occurring?",
        options: [
          "Blizzard",
          "Category 1 Hurricane",
          "Flash Flood",
          "EF1 Tornado"
        ],
        answer: 0,
        hints: [
          "Check the 3 numbers given: 38 mph wind, 1/8 mile visibility, and 4 hours.",
          "Compare those to NWS Blizzard criteria: ≥ 35 mph wind, ≤ 1/4 mile visibility, ≥ 3 hours.",
          "38 ≥ 35, 1/8 ≤ 1/4, and 4 ≥ 3—every single blizzard criterion is met!"
        ],
        explanation: {
          understand: "Identify the winter severe weather type from wind, visibility, and duration data.",
          model: "NWS Blizzard criteria: winds/gusts ≥ 35 mph + falling/blowing snow reducing visibility to ≤ 1/4 mile + lasting ≥ 3 hours.",
          solve: "38 mph ≥ 35 mph, 1/8 mile (0.125) ≤ 1/4 mile (0.25), and 4 hours ≥ 3 hours.",
          verify: "All three official NWS Blizzard Warning conditions are satisfied."
        }
      }
    ]
  },
  {
    stationNum: 2,
    title: "Atmosphere, Air Masses & Front Collisions",
    durationSec: 300,
    topicIds: [3, 4],
    partnerPrompt: {
      partnerA: "Partner A traces the arrows on the cross-section diagram showing warm, moist air vs. dense cold air.",
      partnerB: "Partner B connects rising air to cooling, condensation, and cloud building."
    },
    visualKey: "station-front-cross",
    questions: [
      {
        id: "s2q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [3, 4],
        source_ref: "UCAR SciEd",
        prompt: "Look at the Cold Front cross-section diagram. Why does a fast-moving cold front frequently trigger tall thunderstorms?",
        options: [
          "Cold air is lighter than warm air, so it floats above the clouds",
          "Dense cold air acts like a wedge, rapidly lifting warm, moist air upward where it cools and condenses",
          "Cold fronts pull air downward to clear away all clouds",
          "Cold fronts stop evaporation from happening anywhere on Earth"
        ],
        answer: 1,
        hints: [
          "Which air is denser (heavier): cold air or warm air?",
          "Because cold air is denser, it stays near the ground and shoves warm, humid air sharply upward.",
          "As warm moist air rises fast into the cooler troposphere, water vapor condenses into tall cumulonimbus storm clouds."
        ],
        explanation: {
          understand: "Explain the atmospheric mechanism by which cold fronts spawn thunderstorms.",
          model: "Cold air is denser than warm air; rising warm moist air cools and condenses.",
          solve: "The advancing cold air wedges beneath the warm, humid air mass, forcing rapid upward lift (convection) that builds towering storm clouds.",
          verify: "This directly matches UCAR SciEd and NWS front mechanics."
        }
      },
      {
        id: "s2q2",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [4],
        source_ref: "UCAR SciEd",
        prompt: "In which layer of Earth's atmosphere do thunderstorms, tornadoes, hurricanes, and blizzards form, and what drives wind across it?",
        options: [
          "Troposphere; wind moves from High air pressure toward Low air pressure due to uneven solar heating",
          "Outer space; wind is caused by spinning satellites",
          "Troposphere; wind always blows from Low pressure to High pressure",
          "Earth's core; wind is pushed by underground rivers"
        ],
        answer: 0,
        hints: [
          "Which atmospheric layer sits closest to Earth's surface?",
          "Think about how air moves when you let go of an inflated balloon—from high pressure inside to lower pressure outside!",
          "Weather happens in the troposphere, and air flows from High (H) pressure to Low (L) pressure."
        ],
        explanation: {
          understand: "Identify the weather layer of Earth's atmosphere and the pressure direction of wind.",
          model: "Troposphere = lowest weather layer; uneven heating by the Sun creates pressure differences.",
          solve: "Air flows horizontally from areas of Higher air pressure toward areas of Lower air pressure, generating wind.",
          verify: "Confirmed by UCAR SciEd and NC ESS.5.1 standards."
        }
      }
    ]
  },
  {
    stationNum: 3,
    title: "Thunderstorm Lab: Stages, Hail & Lightning",
    durationSec: 300,
    topicIds: [5],
    partnerPrompt: {
      partnerA: "Partner A checks the updraft/downdraft arrows in the 3-stage thunderstorm diagram.",
      partnerB: "Partner B verifies the exact science of hail formation and lightning safety."
    },
    visualKey: "station-tstorm-lab",
    questions: [
      {
        id: "s3q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [5],
        source_ref: "NOAA/NWS",
        prompt: "What causes a thunderstorm to enter its Dissipating Stage and finally weaken?",
        options: [
          "The Sun suddenly explodes",
          "Cool sinking downdrafts spread out and cut off the supply of warm, moist rising updrafts",
          "All the lightning bolts run out of gravity",
          "Hailstones pull the cloud back into the ocean"
        ],
        answer: 1,
        hints: [
          "Remember what fuels a thunderstorm: warm, moist air rising in updrafts.",
          "During the Mature Stage, heavy rain drags cool air downward (downdrafts).",
          "Once those cool downdrafts choke off the warm updraft fuel, the storm enters the Dissipating Stage."
        ],
        explanation: {
          understand: "Identify the physical trigger that ends an ordinary thunderstorm cell.",
          model: "Thunderstorms run on warm, moist updrafts; rain-cooled downdrafts oppose them.",
          solve: "When downdrafts dominate and cut off warm updraft inflow, the storm loses its energy source and dissipates.",
          verify: "Matches NOAA/NWS 3-stage thunderstorm lifecycle."
        }
      },
      {
        id: "s3q2",
        type: "mcq",
        isTieBreaker: true,
        topicIds: [5],
        source_ref: "NOAA/NWS",
        prompt: "★ TIE-BREAKER: How can large, quarter-sized hailstones form during a hot 92°F North Carolina July afternoon?",
        options: [
          "Air near the ground drops below 32°F for 10 seconds",
          "Powerful updrafts carry raindrops high into the freezing upper part of a towering cumulonimbus cloud repeatedly, adding frozen layers until the hail is too heavy to stay aloft",
          "Cold snow blows down from the North Pole in 5 minutes",
          "Lightning freezes puddles on the playground and throws them upward"
        ],
        answer: 1,
        hints: [
          "Even when it is 92°F on the ground, what is the temperature 30,000 feet up inside a giant storm cloud?",
          "Strong updrafts act like an elevator lifting water droplets into freezing air aloft.",
          "Each trip up coats the ice pellet in another frozen layer until gravity wins and it falls as hail!"
        ],
        explanation: {
          understand: "Explain how solid ice (hail) forms during a hot summer afternoon.",
          model: "Temperature decreases with height in the troposphere; towering cumulonimbus tops are well below freezing (32°F / 0°C).",
          solve: "Strong updrafts repeatedly lift supercooled raindrops into freezing upper cloud levels, freezing layers onto ice pellets until they grow too heavy for the updraft and plunge to Earth.",
          verify: "Tie-Breaker Rubric Check: Mentions freezing temperatures aloft + strong updrafts + layered growth + gravity overcoming updrafts (NOAA/NWS)."
        }
      }
    ]
  },
  {
    stationNum: 4,
    title: "Tornadoes (EF Scale) vs. Hurricanes (Saffir-Simpson)",
    durationSec: 300,
    topicIds: [6, 7],
    partnerPrompt: {
      partnerA: "Partner A checks the scale table (EF Scale vs. Saffir-Simpson Wind Scale).",
      partnerB: "Partner B checks wind speeds and whether the storm is rated by damage or 1-minute sustained winds."
    },
    visualKey: "station-scales",
    questions: [
      {
        id: "s4q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [6],
        source_ref: "NOAA/NHC",
        prompt: "A hurricane approaching Cape Hatteras has maximum 1-minute sustained winds of 118 mph. Using the Saffir-Simpson Hurricane Wind Scale, what category is it, and is it a 'Major' hurricane?",
        options: [
          "Category 2 — Not a Major hurricane",
          "Category 3 — Yes, a Major hurricane (111–129 mph)",
          "Category 4 — Yes, a Major hurricane",
          "EF3 — Rated on the Enhanced Fujita Scale"
        ],
        answer: 1,
        hints: [
          "Check the Saffir-Simpson chart: Cat 1 (74–95), Cat 2 (96–110), Cat 3 (111–129), Cat 4 (130–156), Cat 5 (≥ 157).",
          "Where does 118 mph fall?",
          "118 mph is between 111 and 129 mph = Category 3, and Categories 3–5 are classified as Major Hurricanes!"
        ],
        explanation: {
          understand: "Classify a hurricane's Saffir-Simpson category from its sustained wind speed.",
          model: "Saffir-Simpson Categories: Cat 1 (74–95), Cat 2 (96–110), Cat 3 (111–129, Major), Cat 4 (130–156, Major), Cat 5 (≥ 157, Major).",
          solve: "118 mph falls inside 111–129 mph → Category 3 (Major Hurricane).",
          verify: "Verified directly against NOAA National Hurricane Center scale."
        }
      },
      {
        id: "s4q2",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [6, 7],
        source_ref: "NOAA/NWS",
        prompt: "After a tornado strikes a rural county, NWS meteorologists inspect damaged roofs, snapped trees, and barns to estimate 3-second wind gusts of 120 mph. What rating do they assign?",
        options: [
          "Category 3 Hurricane",
          "EF0 Tornado (65–85 mph)",
          "EF2 Tornado (111–135 mph)",
          "EF5 Tornado (> 200 mph)"
        ],
        answer: 2,
        hints: [
          "Tornadoes use the Enhanced Fujita (EF) Scale, NOT the Saffir-Simpson Scale.",
          "Check EF ranges: EF0 (65–85), EF1 (86–110), EF2 (111–135), EF3 (136–165), EF4 (166–200), EF5 (> 200).",
          "120 mph fits right inside 111–135 mph = EF2!"
        ],
        explanation: {
          understand: "Assign an Enhanced Fujita rating from post-storm damage gust estimates.",
          model: "EF2 corresponds to estimated 3-second wind gusts of 111–135 mph (Significant damage).",
          solve: "120 mph lies between 111 mph and 135 mph → EF2.",
          verify: "Verified against official NOAA/NWS Enhanced Fujita Scale."
        }
      },
      {
        id: "s4q3",
        type: "mcq",
        isTieBreaker: true,
        topicIds: [6, 7],
        source_ref: "NOAA/NHC",
        prompt: "★ TIE-BREAKER: A Category 1 hurricane (80 mph winds) makes landfall along a low-lying coast. Why does the National Hurricane Center warn people NOT to assume a Category 1 storm is 'safe'?",
        options: [
          "Because Category 1 hurricanes always freeze the beach",
          "Because the Saffir-Simpson Scale measures ONLY sustained wind speed—it does not measure life-threatening storm surge, extreme rainfall flooding, or spawned tornadoes",
          "Because Category 1 is stronger than Category 5",
          "Because hurricanes grow stronger once they move far inland over mountains"
        ],
        answer: 1,
        hints: [
          "What is the ONLY variable measured by the Saffir-Simpson Hurricane Wind Scale?",
          "Think about Hurricane Florence (2018) in NC—it landed as Cat 1 yet caused catastrophic flooding!",
          "Storm surge, heavy rain flooding, and tornadoes can all be deadly even in a Cat 1 hurricane."
        ],
        explanation: {
          understand: "Evaluate the limitation of the Saffir-Simpson Scale in hazard communication.",
          model: "Saffir-Simpson rates maximum 1-minute sustained winds only.",
          solve: "Water hazards (coastal storm surge and inland freshwater flooding) and spin-up tornadoes are NOT included in the wind category, yet cause the majority of hurricane deaths.",
          verify: "Tie-Breaker Rubric Check: Explicitly states wind-only limitation + names non-wind hazards (surge, rain flooding, tornadoes)."
        }
      }
    ]
  },
  {
    stationNum: 5,
    title: "Surface Weather Map Interpretation",
    durationSec: 300,
    topicIds: [8],
    partnerPrompt: {
      partnerA: "Partner A reads the map compass rose, city markers (Asheville, Raleigh, Wilmington), and H/L centers.",
      partnerB: "Partner B checks which way the front triangles and semicircles point to predict tomorrow's weather."
    },
    visualKey: "station-weather-map",
    questions: [
      {
        id: "s5q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [8],
        source_ref: "NOAA/NWS",
        prompt: "Examine the North Carolina Weather Map: A blue line with triangles pointing east is approaching Raleigh from the west, while a blue 'H' sits far behind it over Tennessee. What weather change should Raleigh expect next?",
        options: [
          "A cold front passing through with possible thunderstorms and gusty winds, followed later by cooler, clearer weather as High pressure arrives",
          "A sudden warm heatwave with no clouds at all",
          "A stalled stationary front that never moves",
          "No weather change for 30 days"
        ],
        answer: 0,
        hints: [
          "What does a blue line with triangles represent? Which way are the triangles pointing?",
          "Cold fronts moving east bring brief storms/showers and cooler air behind them.",
          "Behind the front sits a blue 'H' (High Pressure), which brings sinking air and clear skies!"
        ],
        explanation: {
          understand: "Forecast sequential weather changes from an NWS surface map.",
          model: "Blue line + triangles = Cold Front (triangles point in direction of movement); Blue 'H' = High Pressure (fair/clear skies).",
          solve: "As the eastward-moving cold front crosses Raleigh, expect storms/showers and a temperature drop, followed by clear, calmer weather under the trailing High.",
          verify: "Matches standard NOAA/NWS surface analysis interpretation."
        }
      },
      {
        id: "s5q2",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [8],
        source_ref: "NOAA/NWS",
        prompt: "Along the southern coast near Wilmington, the map shows a line with alternating red semicircles on one side and blue triangles on the other. What front is this, and what hazard can it cause?",
        options: [
          "A warm front that clears skies in 5 minutes",
          "A stationary front that stalls over the area, potentially causing days of repeated rain and flooding",
          "A dry high-pressure ridge",
          "A blizzard front"
        ],
        answer: 1,
        hints: [
          "Look at the symbol: alternating red half-circles AND blue triangles pointing opposite directions.",
          "When neither cold nor warm air can push the other away, the front stays 'stationary' (stalled).",
          "Stalled fronts keep generating rain over the same area, raising flood risk!"
        ],
        explanation: {
          understand: "Identify a stationary front symbol and its typical precipitation hazard.",
          model: "Alternating red semicircles + blue triangles = Stationary Front.",
          solve: "Because stationary fronts stall in place, repeated rainbands can train over the same region and cause flooding.",
          verify: "Verified against NOAA/NWS surface map legend."
        }
      }
    ]
  },
  {
    stationNum: 6,
    title: "Watch vs. Warning & Safety Action Drill",
    durationSec: 300,
    topicIds: [9, 10, 18],
    partnerPrompt: {
      partnerA: "Partner A checks whether the alert is a Watch, Warning, or Advisory.",
      partnerB: "Partner B checks the exact Ready.gov / NWS safety action for that specific hazard."
    },
    visualKey: "station-alerts",
    questions: [
      {
        id: "s6q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [9, 10],
        source_ref: "Ready.gov",
        prompt: "Your school receives an official TORNADO WARNING while your class is in a second-floor science room with large glass windows. What is the correct procedure?",
        options: [
          "Open all the windows to equalize air pressure and stay seated",
          "Move promptly to the designated lowest-floor interior hallway away from windows, crouch low, and protect heads and necks",
          "Run outside to the school bus parking lot",
          "Wait 30 minutes to see if a funnel appears outside the window"
        ],
        answer: 1,
        hints: [
          "First: Opening windows is a dangerous MYTH! Never waste time opening windows.",
          "Remember the Ready.gov Tornado rule: Go LOW, go to the CENTER, cover your head.",
          "Move away from glass windows to the lowest-floor interior space and crouch to protect your head/neck."
        ],
        explanation: {
          understand: "Select the correct immediate indoor shelter procedure during a Tornado Warning.",
          model: "Warning = immediate action. Tornado rule: Lowest level, interior windowless space, protect head/neck.",
          solve: "Moving to the lowest-floor interior hallway avoids flying glass and outer wall collapse.",
          verify: "Matches Ready.gov Kids & NOAA/NWS tornado safety guidelines."
        }
      },
      {
        id: "s6q2",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [10],
        source_ref: "NOAA/NWS",
        prompt: "After a heavy thunderstorm, 14 inches of swift muddy floodwater is rushing across a neighborhood street. A driver thinks their sedan is heavy enough to cross safely. What does NOAA/NWS data prove?",
        options: [
          "Cars need at least 6 feet of water before they float",
          "Just 12 inches (1 foot) of moving water can float and carry away most standard cars—Turn Around, Don't Drown!",
          "Driving faster keeps tires dry",
          "Muddy water is less buoyant than clear water so it is safe"
        ],
        answer: 1,
        hints: [
          "Recall the 3 NWS Turn Around, Don't Drown benchmarks: 6 inches, 12 inches, 2 feet.",
          "6 inches knocks down an adult; 12 inches floats most cars; 2 feet sweeps away SUVs/trucks.",
          "14 inches is deeper than 12 inches—definitely enough to carry away a sedan!"
        ],
        explanation: {
          understand: "Apply verified floodwater depth thresholds to a real safety scenario.",
          model: "NWS TADD thresholds: 6 in = knocks adult down; 12 in = carries away most cars; 24 in (2 ft) = carries away SUVs/trucks.",
          solve: "14 inches > 12 inches, meaning the car is at severe risk of being swept away.",
          verify: "Directly verified from NOAA/NWS Turn Around, Don't Drown campaign."
        }
      },
      {
        id: "s6q3",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [9, 18],
        source_ref: "Ready.gov",
        prompt: "A Hurricane Watch is issued for your coastal county 48 hours ahead. Which item is MOST essential for receiving official Warnings if electricity and cell towers fail?",
        options: [
          "A battery-powered or hand-crank NOAA Weather Radio",
          "A plug-in desktop television",
          "A decorative sundial",
          "A pair of sunglasses"
        ],
        answer: 0,
        hints: [
          "What happens to plug-in TVs and Wi-Fi routers when power lines snap?",
          "Which Ready.gov emergency kit tool works without wall power or internet?"
        ],
        explanation: {
          understand: "Choose a reliable emergency communication tool during power outages.",
          model: "Ready.gov kits require off-grid communication: battery-powered or hand-crank NOAA Weather Radio.",
          solve: "Unlike wall-powered TVs, a battery/hand-crank weather radio broadcasts direct 24/7 NWS alerts even in total blackouts.",
          verify: "Verified by Ready.gov Kids Emergency Kit checklist."
        }
      }
    ]
  },
  {
    stationNum: 7,
    title: "Weather Instruments & Remote Sensing",
    durationSec: 300,
    topicIds: [16],
    partnerPrompt: {
      partnerA: "Partner A inspects the 4 instrument illustrations on the lab bench diagram.",
      partnerB: "Partner B matches each tool to what atmospheric variable it measures."
    },
    visualKey: "station-tools",
    questions: [
      {
        id: "s7q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [16],
        source_ref: "UCAR SciEd",
        prompt: "A meteorologist wants to measure (1) the amount of water vapor in the air, (2) wind direction, and (3) upper-atmosphere conditions 10 miles high. Which set of tools should they choose?",
        options: [
          "Hygrometer, Wind Vane, and Weather Balloon with Radiosonde",
          "Rain Gauge, Thermometer, and Anemometer",
          "Barometer, Rain Gauge, and Ruler",
          "Anemometer, Hygrometer, and Sundial"
        ],
        answer: 0,
        hints: [
          "Match each job one by one: Humidity = ? Wind direction = ? Upper-air vertical profile = ?",
          "Hygrometer = humidity; Wind Vane = wind direction; Weather Balloon + Radiosonde = upper-air data.",
          "Check option A—all three match in exact order!"
        ],
        explanation: {
          understand: "Match three distinct atmospheric measurements to their exact scientific instruments.",
          model: "Hygrometer → humidity; Wind Vane → wind direction; Radiosonde on Weather Balloon → upper-atmosphere temperature, pressure, humidity, and wind.",
          solve: "Option A pairs all three tools accurately.",
          verify: "Verified against UCAR SciEd weather instruments guide."
        }
      },
      {
        id: "s7q2",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [16],
        source_ref: "UCAR SciEd",
        prompt: "How does Doppler Radar differ from a Weather Satellite when meteorologists track severe storms?",
        options: [
          "Doppler radar sits on the ground sending radio waves to detect local rain, hail, and storm rotation; satellites orbit high in space viewing huge cloud systems and hurricanes",
          "Doppler radar orbits the Moon while satellites spin cups in the schoolyard",
          "Both are liquid thermometers placed in puddles",
          "Weather satellites measure only indoor room temperatures"
        ],
        answer: 0,
        hints: [
          "Where is a satellite located? Where is a Doppler radar dome located?",
          "Think about scale: space view of whole hurricanes vs. ground-based radio waves detecting tornado rotation inside a local storm."
        ],
        explanation: {
          understand: "Contrast two key remote-sensing weather technologies.",
          model: "Ground-based Doppler radar uses microwave radio pulses + Doppler shift to detect precipitation intensity and wind motion; space-based satellites image broad cloud patterns and ocean storms.",
          solve: "Option A accurately contrasts both instruments' locations and capabilities.",
          verify: "Verified against NOAA/NWS and UCAR SciEd."
        }
      }
    ]
  },
  {
    stationNum: 8,
    title: "Weather Station Data Table Analysis",
    durationSec: 300,
    topicIds: [17, 20],
    partnerPrompt: {
      partnerA: "Partner A reads each time row (9 AM, 12 PM, 3 PM, 6 PM) in the weather station log table.",
      partnerB: "Partner B calculates how air pressure, wind speed, and temperature changed across the afternoon."
    },
    visualKey: "station-data-table",
    questions: [
      {
        id: "s8q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [17, 20],
        source_ref: "NOAA/NWS",
        prompt: "Study the Station Data Table (9 AM → 3 PM: Temp 78°F → 84°F, Humidity 60% → 86%, Pressure 1018 mb → 1001 mb, Wind 6 mph S → 28 mph SW; then 6 PM: Temp 66°F, Pressure 1009 mb, Wind 14 mph NW, Rain 1.4 in). Between which two times did the cold front most likely pass?",
        options: [
          "Between 9:00 AM and 12:00 PM",
          "Between 3:00 PM and 6:00 PM",
          "Before 6:00 AM",
          "No front passed because temperature stayed the same"
        ],
        answer: 1,
        hints: [
          "Look for the sudden temperature DROP, wind shift to NW, heavy rain, and pressure starting to rebound!",
          "At 3:00 PM it was 84°F with lowest pressure (1001 mb) and SW winds. By 6:00 PM it plunged to 66°F with NW winds and 1.4 in of rain!",
          "That sharp 18°F drop + wind shift + rain happened between 3:00 PM and 6:00 PM."
        ],
        explanation: {
          understand: "Pinpoint cold-front passage timing using multi-variable station observations.",
          model: "Cold front passage brings: pressure minimum followed by rise, sharp temperature drop, wind shift (SW → NW), and convective rainfall.",
          solve: "From 3 PM to 6 PM: Temp dropped 84°F → 66°F (−18°F), wind shifted SW → NW, 1.4 in rain fell, and pressure rose 1001 → 1009 mb.",
          verify: "Every meteorological indicator confirms passage between 3:00 PM and 6:00 PM."
        }
      },
      {
        id: "s8q2",
        type: "mcq",
        isTieBreaker: true,
        topicIds: [17, 20],
        source_ref: "NOAA/NWS",
        prompt: "★ TIE-BREAKER: At 3:00 PM, air pressure had fallen 17 mb in 6 hours while humidity climbed to 86% and wind gusts reached 28 mph. What was the barometer warning meteorologists about BEFORE the rain began?",
        options: [
          "That calm, sunny high pressure was building overhead",
          "That a strengthening low-pressure system and front were rapidly approaching, signaling rising air and high storm potential",
          "That the Gulf Stream had disappeared",
          "That winter climate had started in July"
        ],
        answer: 1,
        hints: [
          "What does a rapid DROP in barometric air pressure always signal?",
          "Combine falling pressure (rising air) + high 86% humidity (moisture) + strengthening winds."
        ],
        explanation: {
          understand: "Interpret pre-storm barometric pressure and moisture trends.",
          model: "Rapidly falling pressure = strengthening low pressure and strong upward air motion; high humidity = abundant moisture fuel.",
          solve: "The 17 mb drop + 86% humidity warned that an active low-pressure front with heavy precipitation/storms was imminent.",
          verify: "Tie-Breaker Rubric Check: Connects falling barometric pressure to rising air/low pressure + high humidity fuel."
        }
      }
    ]
  },
  {
    stationNum: 9,
    title: "Environmental, Habitat & Landform Impacts",
    durationSec: 300,
    topicIds: [11, 12, 13, 14, 15],
    partnerPrompt: {
      partnerA: "Partner A examines the coastal & river ecosystem impact diagram.",
      partnerB: "Partner B traces cause-and-effect from storm force → landform/habitat impact → community resilience."
    },
    visualKey: "station-impacts",
    questions: [
      {
        id: "s9q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [13, 14],
        source_ref: "NOAA/NWS",
        prompt: "Why do coastal scientists protect sand dunes covered with sea oats and coastal salt marshes along North Carolina's coast?",
        options: [
          "Because sea oats make hurricanes spin faster",
          "Because plant roots anchor sand against wind/wave erosion, and dunes and wetlands absorb storm surge energy before it hits homes",
          "Because sand dunes prevent rain from ever falling",
          "Because marshes turn saltwater into snow"
        ],
        answer: 1,
        hints: [
          "Think about how plant roots hold soil and sand together.",
          "Dunes act as a physical wall against waves, and wetlands act like sponges soaking up surge and rainwater!"
        ],
        explanation: {
          understand: "Explain how natural coastal landforms and vegetation reduce severe storm damage.",
          model: "Roots stabilize sediment (reducing erosion); wetlands store floodwater and buffer wave energy.",
          solve: "Vegetated dunes and marshes slow coastal erosion and absorb storm surge before it reaches inland infrastructure and habitats.",
          verify: "Verified by NOAA coastal resilience and NC ESS.5.1 curriculum."
        }
      },
      {
        id: "s9q2",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [11, 12, 15],
        source_ref: "Ready.gov",
        prompt: "Following a major river flood, a town's water treatment plant loses power and muddy floodwater fills low neighborhoods. Which combination shows BOTH an environmental impact AND a smart community response?",
        options: [
          "Impact: Polluted runoff enters streams; Response: Boil-water advisories, safe shelters, and keeping residents out of floodwaters",
          "Impact: Snow covers beaches; Response: Open windows to cool houses",
          "Impact: Zero soil moves; Response: Invite kids to swim in creeks",
          "Impact: Rivers turn completely dry; Response: Turn off all weather radios"
        ],
        answer: 0,
        hints: [
          "Check both halves of the answer: (1) real flood impact on water/land, and (2) safe Ready.gov community response."
        ],
        explanation: {
          understand: "Pair an accurate flood environmental effect with an appropriate community emergency response.",
          model: "Floodwaters carry sediment/pollutants and can contaminate water systems; communities respond with safe water guidance, shelters, and flood-avoidance alerts.",
          solve: "Option A accurately links polluted runoff with protective community recovery steps.",
          verify: "Verified against Ready.gov and NOAA flood safety guidance."
        }
      }
    ]
  },
  {
    stationNum: 10,
    title: "North Carolina Real-World Case Study & Capstone",
    durationSec: 300,
    topicIds: [14, 19, 20],
    partnerPrompt: {
      partnerA: "Partner A reads the Hurricane Florence (2018) rainfall bar chart and ocean-fuel map.",
      partnerB: "Partner B checks the final Star Tie-Breaker reasoning for both fuel loss and surface friction!"
    },
    visualKey: "station-nc-case",
    questions: [
      {
        id: "s10q1",
        type: "mcq",
        isTieBreaker: false,
        topicIds: [19, 20],
        source_ref: "NOAA/NWS",
        prompt: "Look at the Hurricane Florence (2018) NC Rainfall Chart (Wilmington ~23 in, Swansboro ~34 in, Elizabethtown ~36 in). What storm behavior best explains why eastern NC received 20–36 inches of rain?",
        options: [
          "Florence raced across North Carolina at 60 mph in under 2 hours",
          "Florence's very slow forward speed caused it to stall over the region, continuously pumping Atlantic moisture inland",
          "Florence was a dry winter blizzard",
          "There was no moisture in the Atlantic Ocean"
        ],
        answer: 1,
        hints: [
          "Compare a garden hose waved quickly across a sidewalk vs. held still in one spot.",
          "Florence stalled over southeastern NC, dumping rain over the same watersheds for days!"
        ],
        explanation: {
          understand: "Interpret real-world North Carolina hurricane rainfall data.",
          model: "Total local rainfall depends heavily on storm moisture supply AND forward speed.",
          solve: "Hurricane Florence moved extremely slowly after making landfall near Wrightsville Beach, dropping 20–30+ inches (locally up to ~36 inches) and triggering historic river flooding.",
          verify: "Verified directly from NOAA/NWS Hurricane Florence (2018) records."
        }
      },
      {
        id: "s10q2",
        type: "mcq",
        isTieBreaker: true,
        topicIds: [6, 19, 20],
        source_ref: "NOAA/NHC",
        prompt: "★ FINAL TIE-BREAKER: Using NC Essential Standard ESS.5.1 (Ocean & Atmosphere interactions), explain WHY a hurricane intensifies over the warm Gulf Stream off North Carolina's coast (≥ 80°F) and then weakens in wind speed after moving inland.",
        options: [
          "Warm ocean water supplies heat and evaporating moisture that fuel rising thunderstorms and drop air pressure; once over land, the storm loses that warm ocean fuel AND rough land friction disrupts and slows its winds",
          "Cold ocean water freezes the eye open, and inland roads heat the storm back up",
          "Ocean fish push the wind faster, and trees block sunlight so rain stops instantly",
          "Hurricanes do not use ocean heat—they only strengthen over dry mountains"
        ],
        answer: 0,
        hints: [
          "Split your reasoning into two parts: (1) What fuels a hurricane over the warm Gulf Stream?",
          "(2) What TWO things change the moment a hurricane crosses onto land?",
          "Over warm water (≥ 80°F): heat + evaporation fuel convection. Over land: fuel cut off + surface friction slows winds!"
        ],
        explanation: {
          understand: "Synthesize ocean-atmosphere energy transfer (ESS.5.1) for hurricane intensification and decay.",
          model: "Energy Engine = warm ocean water (≥ 80°F / 27°C) transferring heat and water vapor; Decay = loss of marine heat/moisture + increased surface friction over land.",
          solve: "Option A gives the complete, verified two-part physical mechanism for both intensification over the Gulf Stream and weakening inland.",
          verify: "Tie-Breaker Rubric Check: Cites ≥ 80°F warm ocean evaporation/heat fuel + land fuel cutoff + land friction (NOAA/NHC)."
        }
      }
    ]
  }
];
