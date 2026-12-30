// Storm Chasers Academy — Verified 20-Topic Curriculum, Lightning Round, Damage Detective & Card Sort Data
// Aligned to NC Science Olympiad Division A: Storm Chasers & NC Essential Standards ESS.5.1

export const CURRICULUM_TOPICS = [
  {
    id: 1,
    title: "5 Major Severe Weather Types",
    category: "Storm Basics",
    essAlignment: "ESS.5.1.1 / ESS.5.1.2",
    source_ref: "NOAA/NWS",
    diagramKey: "severe-types",
    tier1: "Severe weather means powerful, dangerous storms that can harm people, animals, and land. The five main types Storm Chasers study are thunderstorms, tornadoes, hurricanes, blizzards, and floods.",
    tier2: "Each storm has official National Weather Service (NWS) traits: Thunderstorms always have lightning and thunder. Tornadoes are violently rotating columns of air touching the ground. Hurricanes are huge spinning ocean storms with sustained winds ≥ 74 mph. Blizzards combine winds ≥ 35 mph and heavy blowing snow for ≥ 3 hours. Floods happen when water overflows onto normally dry land.",
    tier3: "In North Carolina, students can experience all five! Warm, humid air from the Atlantic Ocean and Gulf Stream fuels summer thunderstorms and autumn hurricanes, while colliding cold and warm fronts can trigger tornadoes, flash floods, or winter storms.",
    keyTerms: [
      { term: "Severe Weather", def: "Dangerous atmospheric conditions that threaten life, property, or habitats." },
      { term: "Precipitation", def: "Water falling from clouds as rain, snow, sleet, or hail." },
      { term: "Hazard", def: "A specific danger caused by a storm, such as lightning, hail, wind, or flooding." }
    ],
    quickCheck: {
      q: "Which severe weather event ALWAYS produces lightning?",
      options: ["Thunderstorm", "Blizzard", "Flood", "High-pressure breeze"],
      answer: 0,
      explain: "By NOAA/NWS definition, every thunderstorm produces lightning (which heats air and causes thunder)."
    }
  },
  {
    id: 2,
    title: "Basic Characteristics of Common Storms",
    category: "Storm Basics",
    essAlignment: "ESS.5.1.1",
    source_ref: "NOAA/NWS",
    diagramKey: "storm-characteristics",
    tier1: "Every storm has its own fingerprint! Scientists look at wind speed, visibility, rain or snow amount, and how long the storm lasts to tell them apart.",
    tier2: "NWS official thresholds help classify storms: A Severe Thunderstorm has wind gusts ≥ 58 mph, hail ≥ 1 inch (quarter-sized), or a tornado. A Blizzard Warning requires winds/gusts ≥ 35 mph AND falling or blowing snow reducing visibility to ≤ 1/4 mile for at least 3 consecutive hours. Flash floods rise rapidly within minutes to hours of intense rain.",
    tier3: "Notice a key Storm Chasers trick: heavy rain or lightning alone makes a thunderstorm dangerous, NOT officially 'severe' under NWS warning criteria. And snow depth alone does not make a blizzard—high wind and low visibility for 3+ hours are what count!",
    keyTerms: [
      { term: "Blizzard Criteria", def: "Winds ≥ 35 mph + visibility ≤ 1/4 mile from falling/blowing snow for ≥ 3 hours." },
      { term: "Severe Thunderstorm", def: "A thunderstorm with wind gusts ≥ 58 mph, hail ≥ 1 inch, or a tornado." },
      { term: "Flash Flood", def: "Rapid, dangerous flooding that develops quickly (often within 6 hours) from heavy rain." }
    ],
    quickCheck: {
      q: "For the NWS to issue a Blizzard Warning, winds ≥ 35 mph and visibility ≤ 1/4 mile must last at least how long?",
      options: ["30 minutes", "1 hour", "3 consecutive hours", "24 hours"],
      answer: 2,
      explain: "NOAA/NWS defines a blizzard by winds/gusts ≥ 35 mph and blowing/falling snow reducing visibility to ≤ 1/4 mile for at least 3 consecutive hours."
    }
  },
  {
    id: 3,
    title: "Weather Conditions That Lead to Storms",
    category: "Atmosphere & Fronts",
    essAlignment: "ESS.5.1.2",
    source_ref: "UCAR SciEd",
    diagramKey: "air-masses-fronts",
    tier1: "Imagine giant invisible bubbles of air moving across Earth. When a cold, dry bubble crashes into a warm, wet bubble, the air gets pushed upward—and storms are born!",
    tier2: "Those giant bubbles are called Air Masses—large bodies of air with similar temperature and moisture. The boundary where two different air masses meet is a Front. Cold fronts shove warm, moist air upward quickly, creating tall storm clouds, gusty winds, and sudden temperature drops. Falling air pressure also signals incoming stormy weather.",
    tier3: "At a Warm Front, warm air slides gently up and over cooler air, producing wide areas of steady rain or clouds before warming up. At a Stationary Front, neither air mass wins the tug-of-war, so the boundary stalls and can drop rain for days, causing flooding.",
    keyTerms: [
      { term: "Air Mass", def: "A huge body of air with uniform temperature and humidity throughout." },
      { term: "Front", def: "The boundary line where two different air masses collide." },
      { term: "Humidity", def: "The amount of water vapor (moisture) held in the air." }
    ],
    quickCheck: {
      q: "What happens when a dense cold front pushes underneath a warm, humid air mass?",
      options: [
        "The warm air sinks and skies stay clear",
        "The warm air is forced upward rapidly, forming tall storm clouds",
        "All wind stops completely",
        "Ocean water immediately freezes"
      ],
      answer: 1,
      explain: "Dense cold air wedges under lighter warm, moist air, lifting it quickly so water vapor cools, condenses, and builds thunderstorms."
    }
  },
  {
    id: 4,
    title: "How Changes in Earth's Atmosphere Cause Storms",
    category: "Atmosphere & Fronts",
    essAlignment: "ESS.5.1.2 / ESS.5.1.4",
    source_ref: "UCAR SciEd",
    diagramKey: "atmosphere-layers",
    tier1: "Almost all weather happens in the troposphere—the lowest layer of Earth's blanket of air. The Sun heats Earth unevenly, making warm air rise and cool air sink like a giant conveyor belt!",
    tier2: "This rising of warm air and sinking of cool air is called Convection. As warm, moist air rises into cooler upper parts of the troposphere, its water vapor cools and turns into tiny liquid droplets or ice crystals (Condensation), forming clouds. Differences in air pressure cause air to rush from High (H) pressure toward Low (L) pressure, creating Wind.",
    tier3: "Because the Sun heats oceans and land differently, coastal breezes and giant ocean currents like the Gulf Stream pump heat and water vapor into the atmosphere. The stronger the temperature contrast and pressure drop, the stronger the winds and storm energy!",
    keyTerms: [
      { term: "Troposphere", def: "The lowest layer of Earth's atmosphere where clouds and storms occur." },
      { term: "Convection", def: "The cycle of warm air rising and cooler air sinking, driving wind and storms." },
      { term: "Air Pressure", def: "The weight of the air pressing down on Earth's surface." }
    ],
    quickCheck: {
      q: "What is the primary energy source that heats Earth unevenly and drives weather and the water cycle?",
      options: ["The Moon's gravity", "The Sun's energy", "Underground volcanoes", "Compass magnets"],
      answer: 1,
      explain: "According to ESS.5.1 and UCAR SciEd, energy from the Sun drives evaporation, uneven heating, convection, and weather systems."
    }
  },
  {
    id: 5,
    title: "Thunderstorm Formation & Hazards",
    category: "Storm Mechanics",
    essAlignment: "ESS.5.1.2",
    source_ref: "NOAA/NWS",
    diagramKey: "thunderstorm-stages",
    tier1: "A thunderstorm needs 3 magic ingredients: Moisture (wet air), Unstable Air (warm air ready to rise), and Lift (something to push it up, like a front or Sun-heated ground).",
    tier2: "Every thunderstorm moves through 3 stages in about 30–60 minutes: 1) Cumulus (Developing) Stage—warm updrafts build a puffy cloud taller; 2) Mature Stage—the strongest stage with BOTH updrafts and cool downdrafts, heavy rain, lightning, hail, and gusty winds; 3) Dissipating Stage—cool downdrafts cut off warm air and the storm weakens.",
    tier3: "Inside the tall cumulonimbus cloud, colliding ice crystals and water droplets separate electrical charges, sparking Lightning (~50,000°F—5× hotter than the Sun's surface!). Hail forms when strong updrafts toss raindrops repeatedly up into freezing air until the ice balls become too heavy and fall.",
    keyTerms: [
      { term: "Updraft", def: "A strong current of warm air rising upward inside a storm cloud." },
      { term: "Downdraft", def: "A current of cool air sinking downward, bringing rain and gusty winds." },
      { term: "Cumulonimbus", def: "A towering, anvil-topped thunderstorm cloud capable of lightning and hail." }
    ],
    quickCheck: {
      q: "During which thunderstorm stage are BOTH strong updrafts and cool downdrafts active, producing the heaviest rain and lightning?",
      options: ["Cumulus Stage", "Mature Stage", "Dissipating Stage", "Calm Stage"],
      answer: 1,
      explain: "NOAA/NWS explains that the Mature Stage is the most intense phase, featuring both rising updrafts and sinking downdrafts."
    }
  },
  {
    id: 6,
    title: "Tornadoes (EF Scale) & Hurricanes (Saffir-Simpson)",
    category: "Storm Mechanics",
    essAlignment: "ESS.5.1.2 / ESS.5.1.3",
    source_ref: "NOAA/NHC",
    diagramKey: "tornado-hurricane",
    tier1: "Tornadoes and hurricanes both spin, but they are very different! A tornado is a tight, violent funnel cloud from a thunderstorm over land. A hurricane is a giant spinning ocean storm hundreds of miles wide.",
    tier2: "Tornadoes are rated EF0 (65–85 mph) to EF5 (> 200 mph) on the Enhanced Fujita (EF) Scale using estimated 3-second wind gusts from observed damage. Hurricanes form over warm ocean water ≥ 80°F (~27°C) and have a calm Eye, a fierce Eyewall (strongest winds), spiral Rainbands, and coastal Storm Surge. They are rated Category 1 (74–95 mph) to Category 5 (≥ 157 mph) on the Saffir-Simpson Hurricane Wind Scale.",
    tier3: "Important facts for Science Olympiad: A funnel cloud is ONLY called a tornado once its rotating column of air touches the ground (or water as a waterspout). Also, the Saffir-Simpson Scale rates ONLY 1-minute sustained wind speed—even a Category 1 hurricane can cause deadly storm surge and inland flooding!",
    keyTerms: [
      { term: "Enhanced Fujita (EF) Scale", def: "Rates tornadoes EF0–EF5 based on damage and estimated 3-second wind gusts." },
      { term: "Saffir-Simpson Scale", def: "Rates hurricanes Category 1–5 strictly by maximum 1-minute sustained wind speed." },
      { term: "Eyewall", def: "The ring of violent thunderstorms surrounding a hurricane's calm center eye." }
    ],
    quickCheck: {
      q: "Which part of a hurricane has the calmest winds and clearest skies, right next to the strongest winds in the eyewall?",
      options: ["The outer rainbands", "The storm surge", "The eye", "The anvil top"],
      answer: 2,
      explain: "NOAA/NHC notes the hurricane's eye is a calm center of sinking air surrounded directly by the violent eyewall."
    }
  },
  {
    id: 7,
    title: "Comparing & Contrasting Severe Weather",
    category: "Storm Mechanics",
    essAlignment: "ESS.5.1.1 / ESS.5.1.2",
    source_ref: "NOAA/NWS",
    diagramKey: "storm-compare",
    tier1: "How do meteorologists compare storms? They check 4 clues: Where it forms, How big it is, How long it lasts, and How much warning time we get.",
    tier2: "Tornadoes are narrow (yards to ~1–2 miles wide), usually last minutes, form from land thunderstorms (or hurricane rainbands), and give minutes of warning. Hurricanes are huge (hundreds of miles wide), last days to weeks over warm oceans, and can be tracked days ahead. Blizzards require freezing winter air and blowing snow, while floods can happen in ANY season!",
    tier3: "Storms can also team up! A landfalling hurricane loses its warm ocean fuel and weakens in wind speed, yet its outer rainbands can spawn inland tornadoes and its slow-moving rain can trigger catastrophic flash and river floods hundreds of miles from the coast.",
    keyTerms: [
      { term: "Duration", def: "How long a storm event lasts (minutes for tornadoes vs. days for hurricanes)." },
      { term: "Spatial Scale", def: "How wide an area a storm covers (local path vs. multi-state region)." },
      { term: "Compound Hazard", def: "When one storm triggers another, such as a hurricane spawning tornadoes and floods." }
    ],
    quickCheck: {
      q: "Which comparison between tornadoes and hurricanes is scientifically accurate?",
      options: [
        "Tornadoes are much wider than hurricanes and last for weeks",
        "Hurricanes form over warm oceans and last days, while tornadoes are much narrower and usually last minutes",
        "Both tornadoes and hurricanes can only form in winter",
        "Tornadoes produce ocean storm surge while hurricanes never produce rain"
      ],
      answer: 1,
      explain: "NOAA/NWS & NHC distinguish hurricanes as massive multi-day ocean systems and tornadoes as compact, intense, short-lived vortices."
    }
  },
  {
    id: 8,
    title: "Reading Weather Maps, Symbols & Fronts",
    category: "Forecasting & Alerts",
    essAlignment: "ESS.5.1.2",
    source_ref: "NOAA/NWS",
    diagramKey: "weather-map",
    tier1: "A weather map is like a treasure map of the sky! Blue triangles, red half-circles, and big H and L letters show where calm skies or stormy weather are heading next.",
    tier2: "Know the 5 core NWS surface map symbols: Blue H (High Pressure) = sinking air, fair/clear skies. Red L (Low Pressure) = rising air, clouds, rain, and storms. Cold Front = blue line with triangles pointing the direction cold air is moving. Warm Front = red line with semicircles pointing where warm air moves. Stationary Front = alternating red semicircles and blue triangles pointing opposite ways.",
    tier3: "Pro map tip: The triangles or half-circles ALWAYS point toward the direction the front is traveling! If a blue cold front with triangles pointing east is just west of Raleigh, NC, expect gusty winds, possible thunderstorms, and cooler air arriving from the west.",
    keyTerms: [
      { term: "High Pressure (H)", def: "Blue 'H' showing sinking air that usually brings sunny, calm weather." },
      { term: "Low Pressure (L)", def: "Red 'L' showing rising air that creates clouds, wind, and precipitation." },
      { term: "Isobar", def: "A map line connecting places with equal air pressure; closely packed lines mean strong winds." }
    ],
    quickCheck: {
      q: "On an NWS weather map, what does a blue line with blue triangles pointing east represent?",
      options: [
        "A warm front moving west",
        "A cold front moving east",
        "A stationary front that will not move",
        "A high-pressure clear zone"
      ],
      answer: 1,
      explain: "Blue lines with triangles mark cold fronts, and the triangles point in the direction the cold air mass is advancing."
    }
  },
  {
    id: 9,
    title: "Weather Watch vs. Warning vs. Advisory",
    category: "Forecasting & Alerts",
    essAlignment: "ESS.5.1.2",
    source_ref: "NOAA/NWS",
    diagramKey: "watch-warning",
    tier1: "Remember the famous NWS Taco Rule! A WATCH means all the taco ingredients are on the counter—tacos (storms) are possible! A WARNING means the taco is on your plate right now—take action immediately!",
    tier2: "Official NWS alert levels: 1) ADVISORY = less severe weather that still causes inconvenience or hazards if you aren't careful (use caution). 2) WATCH = conditions are favorable for severe weather in a wide area over the next several hours (Be Prepared & stay alert). 3) WARNING = severe weather is occurring now or imminent on radar/spotters in a smaller local area (Take Shelter Immediately!).",
    tier3: "Never wait for a Warning to make a plan! During a Watch, review your family shelter spot, bring pets inside, charge devices, and monitor a NOAA Weather Radio or trusted local forecast so you can move in seconds if a Warning is issued.",
    keyTerms: [
      { term: "Weather Watch", def: "Conditions are favorable for severe weather to develop — Be Prepared!" },
      { term: "Weather Warning", def: "Hazardous weather is happening now or about to hit — Take Action Immediately!" },
      { term: "Weather Advisory", def: "Less dangerous weather that still warrants caution and awareness." }
    ],
    quickCheck: {
      q: "Doppler radar just detected strong rotation heading straight toward your town. Which NWS alert is issued?",
      options: ["Tornado Watch", "Tornado Warning", "Wind Advisory", "Fair Weather Outlook"],
      answer: 1,
      explain: "A Warning means the hazard is already occurring or imminent on radar/spotters—requiring immediate protective action."
    }
  },
  {
    id: 10,
    title: "Safety Procedures: Before, During & After",
    category: "Safety & Preparedness",
    essAlignment: "ESS.5.1.2",
    source_ref: "Ready.gov",
    diagramKey: "safety-rules",
    tier1: "Smart Storm Chasers know the right safety rule for EVERY storm: 'When Thunder Roars, Go Indoors!', 'Go Low, Go Center' for tornadoes, and 'Turn Around, Don't Drown!' for floods.",
    tier2: "Key Ready.gov & NWS rules: Thunderstorms—move into a sturdy building, avoid wired electronics/plumbing, wait 30 minutes after the last thunder. Tornadoes—go to a basement or lowest-floor windowless interior room (closet/hallway) and cover your head. Hurricanes—evacuate early if ordered, or shelter inside away from windows. Blizzards—stay indoors in warm layers. Floods—move to higher ground; NEVER walk or drive through floodwater.",
    tier3: "Safety continues AFTER the storm passes! Watch out for downed power lines (always assume they are live), broken glass, standing floodwater (which can hide open drains, sharp debris, or electrical current), and damaged trees or buildings. Wait for official 'all-clear' updates.",
    keyTerms: [
      { term: "30-Minute Rule", def: "Stay indoors at least 30 minutes after hearing the last clap of thunder." },
      { term: "Interior Safe Room", def: "A small, windowless room on the lowest floor with as many walls between you and outside as possible." },
      { term: "Turn Around, Don't Drown", def: "NWS flood rule: 6 inches of rushing water knocks down an adult; 12 inches carries away most cars." }
    ],
    quickCheck: {
      q: "The rain has stopped, and you see blue sky, but you heard thunder 10 minutes ago. Is it safe to go back outside to play?",
      options: [
        "Yes, if the rain stopped",
        "No—wait at least 30 minutes after the last thunder",
        "Yes, if you stand under a tall tree",
        "Yes, if you wear rubber sneakers"
      ],
      answer: 1,
      explain: "NOAA/NWS warns lightning can strike up to 10 miles from a storm; stay inside at least 30 minutes after the last thunder."
    }
  },
  {
    id: 11,
    title: "Impacts on People, Homes, Schools & Communities",
    category: "Impacts & Environment",
    essAlignment: "ESS.5.1.2",
    source_ref: "Ready.gov",
    diagramKey: "community-impacts",
    tier1: "Severe weather affects whole neighborhoods: storms can knock out electricity, close schools and roads, damage roofs, and interrupt clean drinking water.",
    tier2: "Different hazards harm communities in different ways: High winds snap power poles and tear off roof shingles. Heavy snow and ice block roads and collapse weak roofs. Floodwaters soak first floors, ruin school supplies, wash out bridges, and contaminate drinking water systems. Power outages can shut off heating, air conditioning, refrigerators, and traffic lights.",
    tier3: "Communities recover faster when people plan ahead—using building codes with storm straps on coastal roofs, elevating homes on stilts near beaches, backing up hospital power with generators, and opening community emergency shelters.",
    keyTerms: [
      { term: "Infrastructure", def: "Essential community systems like roads, bridges, power grids, schools, and water pipes." },
      { term: "Power Outage", def: "Loss of electrical service when wind, ice, lightning, or flooding damages power lines." },
      { term: "Displacement", def: "When people must temporarily leave damaged or flooded homes for safe shelters." }
    ],
    quickCheck: {
      q: "Why do many coastal homes in North Carolina's Outer Banks sit high up on wooden pilings (stilts)?",
      options: [
        "To catch more snow during winter",
        "To help protect living spaces above hurricane storm surge and coastal flooding",
        "To make roofs closer to lightning",
        "To block sea breezes"
      ],
      answer: 1,
      explain: "Elevating coastal buildings above expected storm surge levels reduces flood damage to homes and communities."
    }
  },
  {
    id: 12,
    title: "Environmental Effects of Floods, Wind, Lightning & Rain",
    category: "Impacts & Environment",
    essAlignment: "ESS.5.1.2",
    source_ref: "NOAA/NWS",
    diagramKey: "env-effects",
    tier1: "Storms don't just affect buildings—they reshape nature! Wind snaps trees, lightning can ignite dry forests, and rushing floodwater carries mud, trash, and pollution into streams.",
    tier2: "Key environmental effects: Flooding saturates soil, washes away nutrient-rich topsoil, and sweeps runoff (oil, trash, fertilizers) into rivers and bays. Extreme winds uproot forest canopies and strip leaves. Lightning strikes can start wildfires during dry spells. Heavy precipitation triggers mudslides on steep mountain slopes and swells rivers over their banks.",
    tier3: "Some storm effects also play natural long-term roles: river floods can deposit rich silt on floodplains, and fallen trees create shelter logs for insects and fungi—but extreme or repeated severe events can overwhelm ecosystems and pollute waterways.",
    keyTerms: [
      { term: "Runoff", def: "Rainwater that flows over land instead of soaking in, carrying soil and pollutants into streams." },
      { term: "Topsoil", def: "The nutrient-rich upper layer of soil that plants depend on to grow." },
      { term: "Waterlogging", def: "When soil becomes completely soaked with floodwater, blocking oxygen from plant roots." }
    ],
    quickCheck: {
      q: "How can heavy flooding harm the water quality of nearby rivers and lakes?",
      options: [
        "It turns river water into solid ice",
        "Fast runoff washes mud, trash, and chemicals from land into waterways",
        "It removes all water from the river",
        "It stops all fish from swimming downstream"
      ],
      answer: 1,
      explain: "Flood runoff sweeps sediment, debris, and surface pollutants into creeks, rivers, and coastal sounds."
    }
  },
  {
    id: 13,
    title: "Impacts on Plants, Animals & Habitats",
    category: "Impacts & Environment",
    essAlignment: "ESS.5.1.2",
    source_ref: "UCAR SciEd",
    diagramKey: "habitats-wildlife",
    tier1: "Wild animals and plants feel storms too! High winds knock down bird nests, floods wash away burrows, and salty hurricane storm surge can harm freshwater plants.",
    tier2: "Plants suffer broken branches, uprooted trunks, stripped leaves, hail damage, or drowning roots during long floods. Animals lose shelter (nests, dens, hollow trees) and food sources (berries, seeds, insects). In coastal hurricanes, salty ocean storm surge can flood freshwater marshes and kill plants and amphibians that cannot tolerate salt.",
    tier3: "Animals have amazing survival instincts: birds often sense falling air pressure and fly away or shelter in dense shrubs; fish swim to deeper, calmer water; sea turtle nests on sandy dunes can be washed out by late-summer hurricanes, which is why coastal conservation teams monitor beaches after storms.",
    keyTerms: [
      { term: "Habitat", def: "The natural home that gives a plant or animal food, water, shelter, and space." },
      { term: "Saltwater Intrusion", def: "When salty ocean storm surge floods into freshwater soils, marshes, or ponds." },
      { term: "Food Web Disruption", def: "When losing plants or prey animals makes it harder for other wildlife to find food." }
    ],
    quickCheck: {
      q: "How can hurricane storm surge specifically harm freshwater marsh plants near the coast?",
      options: [
        "By covering them with dry snow",
        "By flooding freshwater habitats with salty ocean water that kills salt-sensitive plants",
        "By freezing their roots in July",
        "By making soil too dry"
      ],
      answer: 1,
      explain: "Ocean storm surge pushes saltwater inland into freshwater ecosystems, stressing or killing plants adapted only to fresh water."
    }
  },
  {
    id: 14,
    title: "Erosion & Landform Changes (NC Coastal Examples)",
    category: "Impacts & Environment",
    essAlignment: "ESS.5.1.3",
    source_ref: "NOAA/NWS",
    diagramKey: "nc-coastal-erosion",
    tier1: "Moving water and howling wind act like giant bulldozers! They pick up sand, soil, and rocks (Erosion) and drop them somewhere new (Deposition), changing beaches, hills, and rivers.",
    tier2: "Severe storms speed up landform changes dramatically: Flash floods carve deep gullies into hillsides and reshape riverbanks. Hurricane waves and storm surge chew away sand dunes and beaches (Coastal Erosion), sometimes washing sand completely across narrow barrier islands (Overwash).",
    tier3: "Real North Carolina example: In 2003, Hurricane Isabel (Category 2) hit the Outer Banks and its storm surge carved a brand-new 2,000-foot-wide channel ('Isabel Inlet') right across Hatteras Island, separating Hatteras Village and cutting NC Highway 12! Healthy sand dunes and sea oats help slow erosion by holding sand in place.",
    keyTerms: [
      { term: "Erosion", def: "The wearing away and movement of soil, sand, or rock by water, wind, or ice." },
      { term: "Deposition", def: "The dropping off of eroded sand or sediment in a new location." },
      { term: "Barrier Island", def: "A narrow sandy island (like NC's Outer Banks) parallel to the mainland coast that buffers storm waves." }
    ],
    quickCheck: {
      q: "What happened to Hatteras Island in North Carolina during Hurricane Isabel in 2003?",
      options: [
        "A mountain volcano erupted on the beach",
        "Storm surge and waves eroded a 2,000-foot-wide inlet straight through the barrier island",
        "The Atlantic Ocean dried up for two weeks",
        "A blizzard froze the sand into solid granite"
      ],
      answer: 1,
      explain: "NOAA/NWS documented that Hurricane Isabel's storm surge breached Hatteras Island, carving a ~2,000-foot inlet across NC-12."
    }
  },
  {
    id: 15,
    title: "How Communities Prepare & Respond",
    category: "Safety & Preparedness",
    essAlignment: "ESS.5.1.2",
    source_ref: "Ready.gov",
    diagramKey: "community-prep",
    tier1: "Communities act like a giant rescue team! Before a storm, towns test sirens, clear storm drains, and open shelters. Afterward, utility crews, firefighters, and neighbors help rebuild.",
    tier2: "Community preparedness happens in 3 phases: 1) Before—Meteorologists broadcast alerts, emergency managers map evacuation routes, crews trim trees near power lines, and schools practice tornado drills. 2) During—First responders stand ready, shelters house evacuees, and broadcasts share live road closures. 3) After—Crews clear roads, restore electricity, inspect bridges, and distribute food and clean water.",
    tier3: "Nature helps communities prepare too! Coastal marshes, wetlands, and vegetated sand dunes act like giant sponges and speed bumps that absorb floodwater and weaken storm surge before it reaches homes and schools.",
    keyTerms: [
      { term: "Evacuation Route", def: "A clearly marked highway path leading people safely away from coastal or flood danger zones." },
      { term: "Emergency Shelter", def: "A sturdy public building (such as a school gym) stocked with supplies for residents during disasters." },
      { term: "Storm Drain", def: "Street grates and pipes that carry rainwater away to prevent neighborhood flooding." }
    ],
    quickCheck: {
      q: "Why do city workers clear leaves and trash from street storm drains BEFORE a heavy rainstorm arrives?",
      options: [
        "To make the wind blow faster",
        "So rainwater can flow away quickly instead of backing up and flooding streets",
        "To attract lightning away from trees",
        "To raise the air temperature"
      ],
      answer: 1,
      explain: "Clear storm drains allow heavy rainfall to drain properly, reducing urban street flooding."
    }
  },
  {
    id: 16,
    title: "Meteorologist Tools: Observing & Predicting",
    category: "Tools & Data",
    essAlignment: "ESS.5.1.1 / ESS.5.1.2",
    source_ref: "UCAR SciEd",
    diagramKey: "weather-tools",
    tier1: "Meteorologists use awesome weather gadgets on the ground, in the sky, and even in space to measure temperature, wind, air pressure, humidity, and rain!",
    tier2: "Master all 9 NCSO weather instruments: 1) Thermometer = temperature. 2) Barometer = air pressure. 3) Anemometer = wind speed. 4) Wind Vane = wind direction (points INTO the wind). 5) Hygrometer = humidity (water vapor). 6) Rain Gauge = liquid precipitation amount. 7) Doppler Radar = radio waves detect precipitation & wind rotation inside storms. 8) Weather Satellite = orbits Earth to track hurricanes & cloud systems from space. 9) Weather Balloon + Radiosonde = rises miles high measuring upper-air temp, pressure, humidity, and wind.",
    tier3: "Memory trick for Science Olympiad: 'Anemo' sounds like fast animal → Anemometer = wind SPEED; 'Baro' = weight → Barometer = air PRESSURE; 'Hygro' = water → Hygrometer = HUMIDITY. Doppler Radar is the hero tool that lets NWS spot rotating tornadoes inside thunderstorms!",
    keyTerms: [
      { term: "Anemometer", def: "Spinning-cup instrument that measures wind speed." },
      { term: "Barometer", def: "Instrument that measures atmospheric air pressure (falling pressure = storm approaching)." },
      { term: "Doppler Radar", def: "Sends out radio waves that bounce off rain, hail, and debris to measure storm motion and rotation." },
      { term: "Radiosonde", def: "Sensor box carried aloft by a weather balloon to radio back upper-atmosphere data." }
    ],
    quickCheck: {
      q: "Which pair of weather instruments measures air pressure and wind speed?",
      options: [
        "Thermometer and Rain Gauge",
        "Barometer and Anemometer",
        "Hygrometer and Wind Vane",
        "Satellite and Compass"
      ],
      answer: 1,
      explain: "UCAR SciEd & NWS confirm: a barometer measures air pressure and an anemometer measures wind speed."
    }
  },
  {
    id: 17,
    title: "Using Data & Observations to Spot Patterns",
    category: "Tools & Data",
    essAlignment: "ESS.5.1.1 / ESS.5.1.2",
    source_ref: "NOAA/NWS",
    diagramKey: "data-patterns",
    tier1: "Weather leaves clues in numbers! By reading charts and tables over several hours, Storm Chasers can spot a storm coming BEFORE the first raindrop even falls.",
    tier2: "Look for storm warning patterns in weather station data: Rapidly FALLING barometric pressure (e.g., 1018 mb → 1002 mb), rising humidity, darkening towering cumulus clouds, shifting wind direction, and increasing wind gusts signal an approaching front or severe storm. Rising pressure with clearing skies signals fair weather returning.",
    tier3: "In ESS.5.1, remember the difference between Weather (today's short-term data, like 78°F and stormy) and Climate (the long-term average pattern over 30+ years, like NC's warm, humid summers and active August–October hurricane peak).",
    keyTerms: [
      { term: "Pressure Trend", def: "Whether air pressure is rising (fair weather) or falling (stormy weather approaching)." },
      { term: "Weather vs. Climate", def: "Weather is short-term daily conditions; climate is the long-term average pattern over decades." },
      { term: "Data Table", def: "Organized rows and columns of measurements used to detect trends over time." }
    ],
    quickCheck: {
      q: "A school weather station records air pressure dropping from 1016 mb to 998 mb while wind gusts jump from 6 mph to 28 mph and dark clouds build. What is most likely happening?",
      options: [
        "A high-pressure system is bringing calm, sunny weather",
        "A low-pressure storm or front is approaching",
        "Winter climate has permanently changed in 2 hours",
        "The rain gauge is broken"
      ],
      answer: 1,
      explain: "Falling barometric pressure combined with strengthening winds and building clouds is a classic indicator of an approaching storm system."
    }
  },
  {
    id: 18,
    title: "Emergency Preparedness & Weather Awareness",
    category: "Safety & Preparedness",
    essAlignment: "ESS.5.1.2",
    source_ref: "Ready.gov",
    diagramKey: "emergency-kit",
    tier1: "Being prepared turns fear into confidence! Every family should have 3 things: a way to get weather alerts, a Family Communication Plan, and a 3-Day Emergency Supply Kit.",
    tier2: "Ready.gov Kids recommends packing supplies for at least 3 days: 1 gallon of water per person per day, non-perishable food + a manual can opener, flashlight with extra batteries, battery-powered or hand-crank NOAA Weather Radio, first aid kit, whistle to signal for help, warm blankets/clothes, hygiene items, and comfort items like books or cards.",
    tier3: "Why a battery/hand-crank radio and manual can opener? Because severe storms frequently knock out electricity and cell towers! Checking forecasts daily ('Weather Awareness') helps families act early during Watches instead of panicking during Warnings.",
    keyTerms: [
      { term: "Emergency Supply Kit", def: "A ready-to-grab kit with at least 3 days of water, food, light, radio, and first aid." },
      { term: "NOAA Weather Radio", def: "A special radio that broadcasts 24/7 official NWS warnings even when power or internet fails." },
      { term: "Family Plan", def: "Knowing where to shelter at home, where to meet if separated, and who to contact out of town." }
    ],
    quickCheck: {
      q: "According to Ready.gov, how much drinking and sanitation water should a family pack per person, per day for at least 3 days?",
      options: ["1 cup per day", "1 gallon per person per day", "10 gallons per hour", "Water is not needed"],
      answer: 1,
      explain: "Ready.gov advises storing at least 1 gallon of water per person per day for at least 3 days."
    }
  },
  {
    id: 19,
    title: "Analyzing Real-World Severe Weather Events",
    category: "Real-World Analysis",
    essAlignment: "ESS.5.1.2 / ESS.5.1.3",
    source_ref: "NOAA/NWS",
    diagramKey: "nc-real-storms",
    tier1: "Studying real past storms helps scientists save lives in future storms! North Carolina has experienced famous hurricanes, tornadoes, floods, and winter storms.",
    tier2: "Real NC Case Study — Hurricane Florence (September 2018): Florence made landfall near Wrightsville Beach, NC, and moved very slowly, stalling over the region. It dropped 20 to 30+ inches of rain (locally up to ~36 inches), breaking state tropical rainfall records and causing historic inland river flooding, washed-out roads, and damaged habitats.",
    tier3: "Key scientific lesson from Florence & Isabel: A hurricane's wind category does NOT tell the whole danger story! Florence made landfall as a Category 1 hurricane, yet its slow forward speed caused catastrophic freshwater flooding. Always check wind, storm surge, AND rainfall forecasts!",
    keyTerms: [
      { term: "Landfall", def: "The moment the center (eye) of a hurricane crosses from the ocean onto land." },
      { term: "Forward Speed", def: "How fast a storm travels across the map; slower storms drop far more rain in one place." },
      { term: "Case Study", def: "Examining real data and impacts from an actual storm to learn patterns and safety lessons." }
    ],
    quickCheck: {
      q: "Why did Hurricane Florence (2018) cause such historic, record-breaking rainfall flooding across eastern North Carolina?",
      options: [
        "It moved extremely slowly and stalled over the area, dropping 20–30+ inches of rain",
        "It was a dry desert dust storm",
        "It crossed the entire state in 15 minutes",
        "It only produced hail with no rain"
      ],
      answer: 0,
      explain: "NOAA/NWS documented that Hurricane Florence's slow forward motion caused catastrophic 20–30+ inch (up to ~36 inch) rainfall totals."
    }
  },
  {
    id: 20,
    title: "Problem-Solving With Maps, Charts & Tables",
    category: "Real-World Analysis",
    essAlignment: "ESS.5.1.1 / ESS.5.1.2",
    source_ref: "NCSO Rules",
    diagramKey: "problem-solving",
    tier1: "At an NCSO Storm Chasers tournament, you and your partner are weather detectives! Use 4 steps on every station: Read the title/legend, Check units, Find the pattern, and Pick the safest science-backed answer.",
    tier2: "When solving a station problem: 1) On a Weather Map, check front symbol direction and H/L locations. 2) On a Data Table, track how pressure, temperature, wind, and rain change across rows. 3) On a Chart/Graph, read both X and Y axis labels carefully. 4) On Tie-Breaker Questions, explain BOTH *what* is happening AND *why* using exact science vocabulary.",
    tier3: "Teamwork tip for 2-student teams: Divide and double-check! Partner A reads the question prompt and labels on the chart or map; Partner B checks the numbers, units, and safety rule—then both agree before writing the final answer before the 5-minute bell rings!",
    keyTerms: [
      { term: "Map Legend", def: "The key explaining what colors, symbols, and lines mean on a weather map." },
      { term: "Axis & Units", def: "The labeled scales on a graph (such as mph, °F, inches, or millibars)." },
      { term: "Evidence-Based Reasoning", def: "Backing up your conclusion with specific numbers or observations from the chart or map." }
    ],
    quickCheck: {
      q: "On a Storm Chasers Tie-Breaker question asking why a hurricane weakened after moving inland over North Carolina, what makes the strongest answer?",
      options: [
        "Just writing 'it got tired'",
        "Explaining that land cut off its warm ocean water fuel AND rough land friction slowed its winds",
        "Guessing a random wind speed without explaining",
        "Drawing a smiley face next to the map"
      ],
      answer: 1,
      explain: "High-scoring NCSO tie-breaker answers cite exact scientific causes verified by NOAA/NHC: loss of warm ocean heat/moisture plus surface friction."
    }
  }
];

export const WATCH_WARNING_SCENARIOS = [
  {
    id: "ww1",
    alertText: "Warm, humid air and an approaching cold front make tornadoes POSSIBLE across 14 central North Carolina counties from 2:00 PM to 9:00 PM today.",
    correctAlert: "Watch",
    safetyQuestion: "What is the best action right now?",
    safetyOptions: [
      "Review your safe room plan, charge devices, and monitor NWS updates closely",
      "Run outside to open all house windows",
      "Ignore the forecast because nothing is happening yet"
    ],
    correctSafety: 0,
    explain: "Ingredients are on the counter across a wide area for hours = Tornado WATCH (Be Prepared!).",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww2",
    alertText: "Doppler radar detects a strong rotating thunderstorm moving east at 35 mph toward Wake County with a confirmed funnel touching down near Apex!",
    correctAlert: "Warning",
    safetyQuestion: "What must you do IMMEDIATELY?",
    safetyOptions: [
      "Drive to a highway overpass to watch",
      "Go immediately to a basement or lowest-floor interior windowless room and cover your head",
      "Stand by the living room window to film it"
    ],
    correctSafety: 1,
    explain: "A tornado is occurring/imminent locally = Tornado WARNING (Take Action Immediately!).",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww3",
    alertText: "Heavy rain of 3 inches in 45 minutes is currently flooding streets and creeks in downtown Asheville; water is rising rapidly over low bridges.",
    correctAlert: "Warning",
    safetyQuestion: "Your family is driving and sees water covering the road ahead. What is the NWS rule?",
    safetyOptions: [
      "Drive fast to splash through before it gets deeper",
      "Turn Around, Don't Drown! Move to higher ground and never drive through floodwater",
      "Get out and wade across to check the depth"
    ],
    correctSafety: 1,
    explain: "Rapid flooding is already occurring = Flash Flood WARNING. Just 12 inches of rushing water can carry away most cars!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww4",
    alertText: "A tropical hurricane is 42 hours away from the North Carolina coast; tropical-storm-force or hurricane conditions are POSSIBLE within the next 48 hours.",
    correctAlert: "Watch",
    safetyQuestion: "How should coastal families respond?",
    safetyOptions: [
      "Finish packing the 3-day emergency kit, secure outdoor items, and prepare to follow evacuation orders",
      "Go swimming in the ocean to watch the big waves",
      "Wait until the eyewall hits before buying batteries"
    ],
    correctSafety: 0,
    explain: "NHC issues a Hurricane WATCH 48 hours before tropical-storm-force winds arrive—meaning conditions are possible; prepare now!",
    source_ref: "NOAA/NHC"
  },
  {
    id: "ww5",
    alertText: "Light freezing rain and 1–2 inches of slushy snow may make morning sidewalks and bridges slippery, causing minor travel delays if drivers are not careful.",
    correctAlert: "Advisory",
    safetyQuestion: "What does a Weather Advisory mean?",
    safetyOptions: [
      "No weather will occur today",
      "Use extra caution—conditions are less extreme than a Warning but can still be hazardous",
      "Evacuate the state immediately"
    ],
    correctSafety: 1,
    explain: "An NWS Winter Weather ADVISORY highlights lesser hazards that cause inconveniences and require caution.",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww6",
    alertText: "Winds of 45 mph and heavy blowing snow are reducing visibility to less than 1/4 mile across the mountains right now and will continue for the next 5 hours!",
    correctAlert: "Warning",
    safetyQuestion: "What is the safest choice during this storm?",
    safetyOptions: [
      "Stay indoors in warm layers and avoid traveling on snow-blind roads",
      "Go sledding alone far from home",
      "Leave windows wide open to test the wind speed"
    ],
    correctSafety: 0,
    explain: "Winds ≥ 35 mph + visibility ≤ 1/4 mile from snow for ≥ 3 hours occurring now = Blizzard WARNING!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww7",
    alertText: "NWS radar detects a thunderstorm approaching Charlotte with 65 mph wind gusts and 1.25-inch hail (larger than a quarter) arriving in 15 minutes.",
    correctAlert: "Warning",
    safetyQuestion: "Your soccer team is on the field. What should you do?",
    safetyOptions: [
      "Finish the game since the hail hasn't started yet",
      "Shelter under the tallest metal goalposts or lone tree",
      "Move immediately inside a sturdy building away from windows and stay in until 30 minutes after the last thunder"
    ],
    correctSafety: 2,
    explain: "Gusts ≥ 58 mph and hail ≥ 1 inch imminent on radar = Severe Thunderstorm WARNING!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww8",
    alertText: "Slow-moving rainbands from a stalled stationary front could drop 4–6 inches of rain over already soggy ground across eastern counties tonight.",
    correctAlert: "Watch",
    safetyQuestion: "What smart preparation fits this alert?",
    safetyOptions: [
      "Stay alert for rising creeks, plan higher-ground routes, and never camp near low streams",
      "Walk through flooded ditches to measure rainfall",
      "Turn off all weather alerts before bed"
    ],
    correctSafety: 0,
    explain: "Flooding is possible in the coming hours because conditions are favorable = Flood WATCH.",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww9",
    alertText: "Non-thunderstorm wind gusts of 48 mph may blow down loose trash cans, snap small twigs, and make driving high-profile vehicles tricky this afternoon.",
    correctAlert: "Advisory",
    safetyQuestion: "How should you respond to a Wind Advisory?",
    safetyOptions: [
      "Secure lightweight outdoor toys/bins and use caution outdoors",
      "Hide in a storm cellar for 3 days",
      "Assume a Category 5 hurricane is outside"
    ],
    correctSafety: 0,
    explain: "Non-thunderstorm gusts of 45–57 mph trigger an NWS Wind ADVISORY—less dangerous than a Warning, but use caution.",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww10",
    alertText: "Hurricane-force winds (≥ 74 mph) and life-threatening storm surge are EXPECTED along the Outer Banks within 36 hours as the eye nears shore.",
    correctAlert: "Warning",
    safetyQuestion: "Officials ordered an evacuation for your coastal zone. What must you do?",
    safetyOptions: [
      "Evacuate inland promptly along marked evacuation routes with your emergency kit",
      "Stay on the beach to measure the waves",
      "Wait until bridges close to leave"
    ],
    correctSafety: 0,
    explain: "NHC issues a Hurricane WARNING ~36 hours ahead when hurricane conditions are expected—complete preparations and follow evacuation orders immediately!",
    source_ref: "NOAA/NHC"
  },
  {
    id: "ww11",
    alertText: "Atmospheric conditions across the Piedmont favor strong thunderstorms with large hail and damaging gusts later this evening.",
    correctAlert: "Watch",
    safetyQuestion: "What should your family do during this alert?",
    safetyOptions: [
      "Have multiple ways to receive warnings, bring loose yard gear in, and be ready to head indoors",
      "Cancel all preparations because a Watch means no storm can happen",
      "Take shelter in a metal shed outside"
    ],
    correctSafety: 0,
    explain: "Favorable conditions for severe storms over a wide region later today = Severe Thunderstorm WATCH.",
    source_ref: "NOAA/NWS"
  },
  {
    id: "ww12",
    alertText: "Minor nuisance water ponding is expected in low-lying coastal parking lots during high tide; no major structural flooding is anticipated.",
    correctAlert: "Advisory",
    safetyQuestion: "What is the smart choice?",
    safetyOptions: [
      "Move parked cars to higher spots and avoid driving through salty puddles",
      "Abandon the entire county permanently",
      "Swim in the parking lot water"
    ],
    correctSafety: 0,
    explain: "Minor coastal flooding that causes inconvenience warrants a Coastal Flood ADVISORY (exercise caution).",
    source_ref: "NOAA/NWS"
  }
];

export const DAMAGE_DETECTIVE_CASES = [
  {
    id: "dd1",
    title: "Outer Banks Barrier Island Breach",
    location: "Hatteras Island, North Carolina Coast",
    sceneKey: "outer-banks",
    source_ref: "NOAA/NWS",
    beforeDesc: "A continuous sandy barrier island with grassy dunes protects NC Highway 12 and coastal cottages between the Atlantic Ocean and Pamlico Sound.",
    afterDesc: "Massive waves and an abnormal dome of ocean water pushed by onshore winds chewed away dunes and carved a 2,000-foot-wide saltwater channel right through the road, washing sand into the sound.",
    questions: {
      stormType: {
        prompt: "1. Which severe weather event caused this coastal breach?",
        options: ["Blizzard", "Hurricane with Storm Surge", "Dry Lightning Storm", "EF0 Dust Devil"],
        answer: 1
      },
      impact: {
        prompt: "2. What main landform & habitat impact occurred?",
        options: [
          "Glacial ice formation on the highway",
          "Volcanic lava cooling into basalt",
          "Coastal erosion, overwash, and saltwater flooding of coastal habitats",
          "Drought cracking the ocean floor"
        ],
        answer: 2
      },
      recovery: {
        prompt: "3. Which recovery & future-protection step helps most?",
        options: [
          "Remove all remaining sand dunes so waves move faster",
          "Clear debris safely, restore dunes with native sea oats, and elevate vulnerable structures",
          "Drive through deep saltwater immediately after the storm",
          "Build closer to the surf line without pilings"
        ],
        answer: 1
      }
    },
    scienceNote: "Inspired by Hurricane Isabel (2003) on Hatteras Island, NC: storm surge and wave energy rapidly erode barrier islands, while dune vegetation and wetlands help buffer future storms."
  },
  {
    id: "dd2",
    title: "Narrow Swirl Path Through Pine Woods & Homes",
    location: "Piedmont Neighborhood, North Carolina",
    sceneKey: "tornado-path",
    source_ref: "NOAA/NWS",
    beforeDesc: "A quiet neighborhood surrounded by tall loblolly pines sits under a calm afternoon sky before a rotating supercell thunderstorm approaches.",
    afterDesc: "A sharp, narrow 200-yard-wide path shows snapped and twisted pine trunks, stripped roof shingles, tossed debris, and destroyed bird nests—while houses just two blocks away remain untouched!",
    questions: {
      stormType: {
        prompt: "1. Which storm leaves a sharp, narrow path of twisted trees and localized roof damage?",
        options: ["Blizzard", "Warm Front Drizzle", "Tornado", "River Flood"],
        answer: 2
      },
      impact: {
        prompt: "2. How did this storm affect local wildlife and communities?",
        options: [
          "Pushed ocean saltwater 100 miles inland",
          "Destroyed tree canopy nests/habitats, downed power lines, and damaged roofs along its path",
          "Froze the soil solid for 6 months",
          "Had zero effect on trees or wildlife"
        ],
        answer: 1
      },
      recovery: {
        prompt: "3. What is the safest immediate post-storm step for families?",
        options: [
          "Climb onto damaged roofs right away in flip-flops",
          "Touch sparking utility wires to move them off the road",
          "Ignore structural cracks in walls",
          "Stay away from downed power lines and broken glass, wear sturdy shoes, and wait for officials"
        ],
        answer: 3
      }
    },
    scienceNote: "NWS survey teams inspect twisted trees and building Damage Indicators (DIs) along the narrow damage track to assign an Enhanced Fujita (EF0–EF5) rating."
  },
  {
    id: "dd3",
    title: "Mountain Creek Flash Flood & Gully Erosion",
    location: "Blue Ridge Foothills, Western NC",
    sceneKey: "flash-flood",
    source_ref: "NOAA/NWS",
    beforeDesc: "A clear shallow mountain creek winds beside grassy banks, a small wooden footbridge, and sloped farmland.",
    afterDesc: "After 6 inches of intense rain in 3 hours, muddy raging water tore out the footbridge, carved deep erosion gullies down the hillside, buried stream rocks in silt, and covered the valley road.",
    questions: {
      stormType: {
        prompt: "1. Which severe weather hazard transformed this valley in just a few hours?",
        options: ["Flash Flood from Heavy Precipitation", "Blizzard Whiteout", "Dry Heat Wave", "High Pressure Ridge"],
        answer: 0
      },
      impact: {
        prompt: "2. What major environmental effects happened here?",
        options: [
          "Severe soil erosion (gullies), muddy sediment runoff, washed-out bridge, and disrupted stream habitats",
          "Saltwater intrusion from the Pacific Ocean",
          "Snowdrifts burying the trees",
          "Sand dunes growing in the creek"
        ],
        answer: 0
      },
      recovery: {
        prompt: "3. What should communities do both immediately and long-term?",
        options: [
          "Stay out of floodwaters (Turn Around, Don't Drown), then replant stream-bank roots to hold soil",
          "Wade through muddy rushing water to find the footbridge",
          "Cut down all hillside trees so water runs faster",
          "Build new classrooms directly inside the creek bed"
        ],
        answer: 0
      }
    },
    scienceNote: "Plant roots anchor topsoil against heavy rain erosion. Without vegetation, fast runoff carves gullies and carries sediment into aquatic habitats."
  },
  {
    id: "dd4",
    title: "Mountain Town Snowbound Whiteout",
    location: "High Country, North Carolina",
    sceneKey: "blizzard-town",
    source_ref: "Ready.gov",
    beforeDesc: "Open mountain highways, clear evergreens, and busy school buses move easily through a crisp winter morning.",
    afterDesc: "After 6 hours of 40 mph winds and heavy blowing snow with visibility under 1/4 mile, 4-foot snowdrifts block roads, ice weighs down branches onto power lines, and deer struggle to reach buried grass.",
    questions: {
      stormType: {
        prompt: "1. Which official winter severe weather event struck this town?",
        options: ["Hurricane", "Blizzard", "Tornado", "Dry Thunderstorm"],
        answer: 1
      },
      impact: {
        prompt: "2. How did this event impact people and wildlife?",
        options: [
          "Started a summer drought",
          "Carved an ocean inlet through the mountain",
          "Blocked roads, knocked out power/heat, snapped ice-heavy branches, and buried animal food sources",
          "Created 95°F heat stress"
        ],
        answer: 2
      },
      recovery: {
        prompt: "3. What is the safest recovery action while power is out in freezing weather?",
        options: [
          "Run an outdoor charcoal grill inside the closed living room",
          "Dress in warm layers, stay off snow-blocked roads until plows clear them, and check on neighbors safely",
          "Walk miles in thin sneakers during whiteout winds",
          "Stand under sagging ice-covered power lines"
        ],
        answer: 1
      }
    },
    scienceNote: "NWS Blizzard Warnings require ≥ 35 mph winds and ≤ 1/4 mile visibility for ≥ 3 hours. Ready.gov warns never to use outdoor grills or generators indoors due to carbon monoxide danger."
  },
  {
    id: "dd5",
    title: "Severe Thunderstorm Hail & Lightning Strike",
    location: "Central NC Farm & Woodlot",
    sceneKey: "hail-lightning",
    source_ref: "NOAA/NWS",
    beforeDesc: "Rows of healthy green corn crops and a tall oak grove thrive on a hot, humid July afternoon.",
    afterDesc: "Quarter-sized (1.25-inch) ice stones shredded crop leaves and dented a barn roof, 62 mph straight-line downdraft winds toppled a fence, and a 50,000°F lightning bolt split a tall oak tree.",
    questions: {
      stormType: {
        prompt: "1. Which NWS-classified storm caused all three of these hazards?",
        options: ["Blizzard", "Tsunami", "Severe Thunderstorm", "Warm Front Mist"],
        answer: 2
      },
      impact: {
        prompt: "2. How did hail, wind, and lightning affect plants and property?",
        options: [
          "Covered the farm in ocean saltwater",
          "Shredded plant leaves, damaged barn roofs/fences, and split a tree (with wildfire risk if dry)",
          "Created a permanent glacier",
          "Only produced harmless gentle mist"
        ],
        answer: 1
      },
      recovery: {
        prompt: "3. When is it safe for farmers and kids to go inspect the yard?",
        options: [
          "The very second hail stops while thunder still rumbles overhead",
          "During the storm by standing next to the split oak tree",
          "At least 30 minutes after the last sound of thunder, watching for splintered branches and downed wires",
          "Only after opening every barn window"
        ],
        answer: 2
      }
    },
    scienceNote: "Hail ≥ 1 inch and gusts ≥ 58 mph officially meet NWS Severe Thunderstorm criteria—and lightning can strike miles away even as a storm moves off!"
  }
];

export const CARD_SORT_GAMES = [
  {
    id: "sort-thunderstorm",
    type: "sequence",
    title: "Thunderstorm Lifecycle Sequence",
    subtitle: "Arrange the 5 steps of a thunderstorm from first ingredient to final dissipation!",
    source_ref: "NOAA/NWS",
    items: [
      { id: "ts1", order: 1, text: "Sun heats ground; warm, moist, unstable air begins rising (Moisture + Instability + Lift)." },
      { id: "ts2", order: 2, text: "Cumulus Stage: Rising warm updrafts cool and condense into a towering cumulus cloud." },
      { id: "ts3", order: 3, text: "Mature Stage: Cloud forms an anvil top with BOTH strong updrafts and cool downdrafts." },
      { id: "ts4", order: 4, text: "Peak Hazards: Heavy rain, lightning, thunder, gusty winds, and sometimes hail hit the ground." },
      { id: "ts5", order: 5, text: "Dissipating Stage: Cool downdrafts cut off warm rising air, and the storm weakens and breaks apart." }
    ]
  },
  {
    id: "sort-hurricane",
    type: "sequence",
    title: "Hurricane Formation & Landfall Sort",
    subtitle: "Put the 6 stages of a hurricane's life in exact scientific order!",
    source_ref: "NOAA/NHC",
    items: [
      { id: "hu1", order: 1, text: "Warm tropical ocean water (≥ 80°F / 27°C) evaporates huge amounts of moisture into the air." },
      { id: "hu2", order: 2, text: "Warm, humid air rises and condenses into clusters of thunderstorms, lowering surface air pressure." },
      { id: "hu3", order: 3, text: "More air rushes inward toward the low pressure and Earth's rotation helps the system start spinning." },
      { id: "hu4", order: 4, text: "Sustained winds reach ≥ 74 mph; a clear calm Eye and fierce Eyewall form (Category 1+ Hurricane)." },
      { id: "hu5", order: 5, text: "Landfall: Onshore winds push dangerous Storm Surge onto the coast along with heavy rainbands." },
      { id: "hu6", order: 6, text: "Weakening: Over land, the hurricane loses its warm ocean fuel and land friction slows its winds." }
    ]
  },
  {
    id: "sort-kit",
    type: "bucket",
    title: "Ready.gov 3-Day Emergency Kit Packer",
    subtitle: "Sort each item into 'Pack in Emergency Kit' or 'Leave Behind (Not Safe/Essential)'!",
    source_ref: "Ready.gov",
    buckets: [
      { id: "pack", label: "🎒 Pack in 3-Day Kit", hint: "Essential Ready.gov safety & survival items" },
      { id: "leave", label: "🚫 Leave Behind", hint: "Unsafe, perishable, or non-essential during a power outage" }
    ],
    items: [
      { id: "k1", bucket: "pack", text: "Water (1 gallon per person per day for 3 days)", why: "Clean water is the #1 survival necessity if pipes lose pressure or flood." },
      { id: "k2", bucket: "pack", text: "Battery-powered or hand-crank NOAA Weather Radio", why: "Receives live NWS warnings even when Wi-Fi, TV, and power are out." },
      { id: "k3", bucket: "pack", text: "Canned food + Manual (hand-powered) can opener", why: "Non-perishable food needs no fridge, and a manual opener works without electricity." },
      { id: "k4", bucket: "pack", text: "Flashlight + Extra batteries", why: "Provides safe light during outages without candle fire hazards." },
      { id: "k5", bucket: "pack", text: "Whistle + First Aid Kit", why: "A whistle signals rescuers if trapped, and bandages treat scrapes safely." },
      { id: "k6", bucket: "pack", text: "Warm blankets, sturdy shoes & a book/card game", why: "Protects feet from storm debris, keeps warm, and helps kids stay calm." },
      { id: "k7", bucket: "leave", text: "Ice cream & fresh milk requiring a freezer", why: "Perishable foods spoil rapidly during multi-day power outages." },
      { id: "k8", bucket: "leave", text: "Electric-only microwave popcorn & plug-in toaster", why: "Wall-powered appliances will not work when electricity is knocked out." },
      { id: "k9", bucket: "leave", text: "Indoor charcoal grill for cooking in the bedroom", why: "NEVER burn charcoal indoors—it creates deadly invisible carbon monoxide gas!" },
      { id: "k10", bucket: "leave", text: "Flip-flops for walking through storm debris", why: "Open shoes leave feet vulnerable to broken glass and nails after a storm." }
    ]
  }
];
