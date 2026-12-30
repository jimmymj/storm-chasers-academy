// Storm Chasers Academy — Verified Fun Facts & "Real Science vs. Weather Myth" Deck
// Strictly verified against NOAA/NWS, NOAA/NHC, Ready.gov/FEMA, UCAR SciEd, and NCSO Rules

export const FUN_FACTS = [
  {
    id: "ff1",
    emoji: "⚡",
    title: "5× Hotter Than the Sun's Surface!",
    fact: "A bolt of lightning heats the air around it to about 50,000°F (27,760°C)—roughly 5 times hotter than the surface of the Sun (~10,000°F)! That explosive heating makes the air expand instantly, creating the shock wave we hear as thunder.",
    source_ref: "NOAA/NWS",
    topicId: 5
  },
  {
    id: "ff2",
    emoji: "🌊",
    title: "Storm Surge Is NOT a Tidal Wave!",
    fact: "Hurricane storm surge is an abnormal dome of ocean water pushed onshore by fierce hurricane winds and low pressure above normal tides. A 'tidal wave' (tsunami) is completely different—it is caused by underwater earthquakes, volcanic eruptions, or landslides, NOT weather!",
    source_ref: "NOAA/NHC",
    topicId: 6
  },
  {
    id: "ff3",
    emoji: "🌀",
    title: "Why Hurricanes Weaken Over Land",
    fact: "Hurricanes run on warm tropical ocean water (at least 80°F / 27°C and ~150 feet deep). The moment a hurricane moves inland, it loses its warm ocean fuel AND rough land surfaces (trees, hills, buildings) create friction that slows and disorganizes its winds—though heavy rain flooding can continue far inland!",
    source_ref: "NOAA/NHC",
    topicId: 19
  },
  {
    id: "ff4",
    emoji: "🚗",
    title: "Just 12 Inches Can Float a Car!",
    fact: "Floodwater is far stronger than it looks! Just 6 inches of fast-moving water can knock an adult off their feet, 12 inches (1 foot) can float and carry away most cars, and 2 feet can sweep away most SUVs and trucks. Always 'Turn Around, Don't Drown!'",
    source_ref: "NOAA/NWS",
    topicId: 10
  },
  {
    id: "ff5",
    emoji: "🎈",
    title: "Weather Balloons Fly Twice a Day!",
    fact: "Weather balloons carrying tiny sensor boxes called radiosondes rise miles high into the atmosphere—about 4 meters per second! As they climb, they radio back live temperature, pressure, humidity, and wind data to help meteorologists forecast storms.",
    source_ref: "UCAR SciEd",
    topicId: 16
  },
  {
    id: "ff6",
    emoji: "🏝️",
    title: "Hurricane Isabel Carved a Brand-New NC Inlet!",
    fact: "In September 2003, Category 2 Hurricane Isabel pushed storm surge across North Carolina's Outer Banks, carving a 2,000-foot-wide channel ('Isabel Inlet') right across Hatteras Island and cutting off NC Highway 12 for about two months!",
    source_ref: "NOAA/NWS",
    topicId: 14
  },
  {
    id: "ff7",
    emoji: "🌧️",
    title: "Hurricane Florence's Record NC Rainfall",
    fact: "When Hurricane Florence made landfall near Wrightsville Beach, NC in 2018, its slow forward motion caused it to stall and dump 20 to 30+ inches of rain (locally up to ~36 inches!), breaking North Carolina tropical cyclone rainfall records.",
    source_ref: "NOAA/NWS",
    topicId: 19
  },
  {
    id: "ff8",
    emoji: "🌮",
    title: "The NWS Taco Analogy for Watch vs. Warning",
    fact: "A Weather WATCH is like having taco shells, cheese, and toppings laid out on the kitchen counter—the ingredients are ready, so tacos (storms) are POSSIBLE! A Weather WARNING means the taco is already on your plate right now—TAKE ACTION!",
    source_ref: "NOAA/NWS",
    topicId: 9
  },
  {
    id: "ff9",
    emoji: "❄️",
    title: "You Can Have a Blizzard With ZERO Falling Snow!",
    fact: "Wait—really? YES! If strong winds ≥ 35 mph whip up snow that is ALREADY lying on the ground and reduce visibility to ≤ 1/4 mile for at least 3 consecutive hours, NWS can issue a Ground Blizzard Warning!",
    source_ref: "NOAA/NWS",
    topicId: 2
  },
  {
    id: "ff10",
    emoji: "⏱️",
    title: "Why Lightning Can Strike 'Out of the Blue'",
    fact: "Lightning can strike up to 10 miles away from a thunderstorm's rain core—even when blue sky is overhead! That is why NOAA/NWS teaches: 'When Thunder Roars, Go Indoors!' and stay inside for at least 30 minutes after the last thunder.",
    source_ref: "NOAA/NWS",
    topicId: 10
  }
];

export const MYTH_BUSTERS = [
  {
    id: "mb1",
    statement: "During a Tornado Warning, you should run around opening house windows to equalize air pressure so the house doesn't explode.",
    isScience: false,
    verdictLabel: "WEATHER MYTH!",
    explanation: "FALSE! Houses are not airtight and equalize pressure on their own. Opening windows wastes precious shelter seconds and lets deadly wind and flying debris straight inside. Go LOW and to an INTERIOR room immediately!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "mb2",
    statement: "A highway overpass is a safe place to park and hide if a tornado approaches while you are in a car.",
    isScience: false,
    verdictLabel: "WEATHER MYTH!",
    explanation: "FALSE & VERY DANGEROUS! Overpasses act like wind tunnels that speed up tornadic winds and funnel high-speed flying debris directly into the spaces underneath. Never shelter under an overpass!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "mb3",
    statement: "Every thunderstorm produces lightning, even if the storm is NOT officially classified as a 'Severe Thunderstorm.'",
    isScience: true,
    verdictLabel: "REAL SCIENCE!",
    explanation: "TRUE! All thunderstorms produce lightning (and thunder). NWS classifies a storm as 'Severe' only when it produces gusts ≥ 58 mph, hail ≥ 1 inch, or a tornado—but ALL thunderstorms require moving indoors!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "mb4",
    statement: "Once the rain stops during a thunderstorm, it is immediately safe to run back onto the soccer field.",
    isScience: false,
    verdictLabel: "WEATHER MYTH!",
    explanation: "FALSE! Lightning can strike up to 10 miles from a storm even before rain starts or after rain stops. Stay inside a sturdy building for at least 30 minutes after the very last sound of thunder!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "mb5",
    statement: "The Saffir-Simpson Hurricane Wind Scale rates hurricanes from Category 1 to 5 strictly by sustained wind speed, NOT by storm surge or rainfall.",
    isScience: true,
    verdictLabel: "REAL SCIENCE!",
    explanation: "TRUE! The Saffir-Simpson Scale uses maximum 1-minute sustained winds only. Even a Category 1 hurricane (like Florence in 2018) can cause catastrophic flooding and storm surge!",
    source_ref: "NOAA/NHC"
  },
  {
    id: "mb6",
    statement: "If a big SUV or pickup truck drives slowly, it can safely cross 2 feet of fast-moving floodwater on a road.",
    isScience: false,
    verdictLabel: "WEATHER MYTH!",
    explanation: "FALSE! NOAA/NWS confirms that just 2 feet (24 inches) of rushing water can sweep away most SUVs and pickup trucks—and hidden road washouts may lie beneath muddy water. Turn Around, Don't Drown!",
    source_ref: "NOAA/NWS"
  },
  {
    id: "mb7",
    statement: "A hurricane's center 'eye' is surprisingly calm, but it is surrounded immediately by the eyewall—the ring of the storm's strongest winds.",
    isScience: true,
    verdictLabel: "REAL SCIENCE!",
    explanation: "TRUE! Sinking air in the eye creates calm conditions, which can trick people into going outside too soon—right before the violent opposite side of the eyewall hits!",
    source_ref: "NOAA/NHC"
  },
  {
    id: "mb8",
    statement: "If 24 inches of snow falls softly with almost no wind (5 mph), the National Weather Service calls it a Blizzard.",
    isScience: false,
    verdictLabel: "WEATHER MYTH!",
    explanation: "FALSE! Snow amount alone does NOT make a blizzard. Official NWS Blizzard criteria require sustained winds/gusts ≥ 35 mph AND blowing/falling snow cutting visibility to ≤ 1/4 mile for at least 3 consecutive hours.",
    source_ref: "NOAA/NWS"
  }
];
