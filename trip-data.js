(() => {
  // Reuse guide: customize a trip by editing this file first.
  // index.html owns layout and rendering; this file owns destinations, dates,
  // display copy, links, estimates, and itinerary options.
  const places = {
    Tbilisi: [41.7151, 44.8271],
    Paris: [48.8566, 2.3522],
    Stockholm: [59.3293, 18.0686],
    Warsaw: [52.2297, 21.0122]
  };

  const legColors = ["#2563eb", "#d97706", "#059669", "#7c3aed", "#be123c"];
  const hotelEstimate = { nightlyEur: 170, nightlyUsd: 185 };
  const anchorEventDate = "2026-09-19";
  const connectionNotes = {
    "Scandinavian Airlines, 3:10 PM-6:25 PM, ARN-WAW, 1 stop CPH": {
      en: "Connection: CPH 45m"
    },
    "LOT Polish Airlines, 5:35 AM-9:50 AM, WAW-ARN, 1 stop CPH": {
      en: "Connection: CPH 1h05"
    }
  };

  const copy = {
    pageTitle: "Codex Trip Planner 2026",
    stepsHeading: "Steps",
    stepsMeta: "5 researched flight links",
    visaDate: "By 14 Aug",
    visaStepTitle: "Schengen entry check",
    visaStepDetail: "Check passport/entry rules; keep bookings flexible.",
    visaLinks: [
      ["France-Visas", "https://france-visas.gouv.fr/"],
      ["EU Travel", "https://travel-europe.europa.eu/index_en"],
      ["Georgia MFA", "https://www.geoconsul.gov.ge/"],
      ["IATA", "https://www.iatatravelcentre.com/"]
    ],
    estBag: "est. 20kg bag",
    estimated: "estimated",
    verifiedLegs: "researched legs",
    totalLabel: "Estimated trip total",
    flightSubtotal: "Flights",
    parisHotel: "Paris hotel",
    hotelAdd: "hotel",
    airportSwitch: "Paris airport switch",
    night: "night",
    nights: "nights",
    concert: "Anchor event",
    travel: "Travel",
    stayLabels: { france: "France", sweden: "Sweden", poland: "Poland" },
    places: { Tbilisi: "Tbilisi", Paris: "Paris", Stockholm: "Stockholm", Warsaw: "Warsaw" },
    locale: "en-GB"
  };

  function flightUrl(route, date) {
    const [from, to] = route.split("-");
    const query = `Flights from ${from} to ${to} on ${date}`;
    return `https://www.google.com/travel/flights/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&curr=USD`;
  }

  // Flight row shape:
  // [displayDate, routeTitle, detail, price, note, url]
  //
  // detail format:
  // "Airline, departure-arrival, ORIGIN-DEST, nonstop"
  // "Airline, departure-arrival, ORIGIN-DEST, 1 stop XXX"
  //
  // Keep route, travels, and flights in the same leg order.
  // Keep prices as estimates unless they are booked or captured same-day quotes.
  const options = [
    {
      id: "clean-loop",
      name: "Clean Loop",
      range: "13-29 Sep",
      total: "$1,075",
      route: ["Tbilisi", "Paris", "Stockholm", "Warsaw", "Paris", "Tbilisi"],
      months: ["2026-09"],
      stays: [
        ["2026-09-13", "2026-09-14", "france"],
        ["2026-09-15", "2026-09-19", "sweden"],
        ["2026-09-20", "2026-09-27", "poland"],
        ["2026-09-28", "2026-09-28", "france"]
      ],
      travels: [
        ["2026-09-13", "TBS-PAR"],
        ["2026-09-15", "PAR-STO"],
        ["2026-09-20", "STO-WAW"],
        ["2026-09-28", "WAW-PAR"],
        ["2026-09-29", "PAR-TBS"]
      ],
      flights: [
        ["Sun 13 Sep", "Tbilisi -> Paris", "Georgian Airways, 11:20 AM-2:40 PM, TBS-CDG, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("TBS-CDG", "2026-09-13")],
        ["Tue 15 Sep", "Paris -> Stockholm", "Air France, 9:10 AM-11:50 AM, CDG-ARN, nonstop", "$140", "Base $95 + estimated 20kg checked bag $45", flightUrl("CDG-ARN", "2026-09-15")],
        ["Sun 20 Sep", "Stockholm -> Warsaw", "LOT Polish Airlines, 7:40 AM-9:25 AM, ARN-WAW, nonstop", "$160", "Base $115 + estimated 20kg checked bag $45", flightUrl("ARN-WAW", "2026-09-20")],
        ["Mon 28 Sep", "Warsaw -> Paris", "LOT Polish Airlines, 7:20 AM-10:00 AM, WAW-CDG, nonstop", "$145", "Base $100 + estimated 20kg checked bag $45", flightUrl("WAW-CDG", "2026-09-28")],
        ["Tue 29 Sep", "Paris -> Tbilisi", "Georgian Airways, 3:40 PM-10:00 PM, CDG-TBS, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("CDG-TBS", "2026-09-29")]
      ]
    },
    {
      id: "even-split",
      name: "Even Split",
      range: "15-29 Sep",
      total: "$1,026",
      route: ["Tbilisi", "Paris", "Stockholm", "Warsaw", "Paris", "Tbilisi"],
      months: ["2026-09"],
      stays: [
        ["2026-09-15", "2026-09-15", "france"],
        ["2026-09-16", "2026-09-21", "sweden"],
        ["2026-09-22", "2026-09-26", "poland"],
        ["2026-09-27", "2026-09-28", "france"]
      ],
      travels: [
        ["2026-09-15", "TBS-PAR"],
        ["2026-09-16", "PAR-STO"],
        ["2026-09-22", "STO-WAW"],
        ["2026-09-27", "WAW-PAR"],
        ["2026-09-29", "PAR-TBS"]
      ],
      flights: [
        ["Tue 15 Sep", "Tbilisi -> Paris", "Georgian Airways, 11:20 AM-2:40 PM, TBS-CDG, nonstop", "$286", "Researched fare estimate; checked bag depends on fare", flightUrl("TBS-CDG", "2026-09-15")],
        ["Wed 16 Sep", "Paris -> Stockholm", "Norwegian Air Sweden, 12:25 PM-3:05 PM, CDG-ARN, nonstop", "$129", "Base $84 + estimated 20kg checked bag $45", flightUrl("CDG-ARN", "2026-09-16")],
        ["Tue 22 Sep", "Stockholm -> Warsaw", "LOT Polish Airlines, 10:30 AM-12:15 PM, ARN-WAW, nonstop", "$154", "Base $109 + estimated 20kg checked bag $45", flightUrl("ARN-WAW", "2026-09-22")],
        ["Sun 27 Sep", "Warsaw -> Paris", "Air France, 4:30 PM-7:10 PM, WAW-CDG, nonstop", "$142", "Base $97 + estimated 20kg checked bag $45", flightUrl("WAW-CDG", "2026-09-27")],
        ["Tue 29 Sep", "Paris -> Tbilisi", "Georgian Airways, 3:40 PM-10:00 PM, CDG-TBS, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("CDG-TBS", "2026-09-29")]
      ]
    },
    {
      id: "paris-buffer",
      name: "Paris Buffer",
      range: "11-29 Sep",
      total: "$1,017",
      route: ["Tbilisi", "Paris", "Stockholm", "Warsaw", "Paris", "Tbilisi"],
      months: ["2026-09"],
      stays: [
        ["2026-09-11", "2026-09-14", "france"],
        ["2026-09-15", "2026-09-19", "sweden"],
        ["2026-09-20", "2026-09-27", "poland"],
        ["2026-09-28", "2026-09-28", "france"]
      ],
      travels: [
        ["2026-09-11", "TBS-PAR"],
        ["2026-09-15", "PAR-STO"],
        ["2026-09-20", "STO-WAW"],
        ["2026-09-28", "WAW-PAR"],
        ["2026-09-29", "PAR-TBS"]
      ],
      flights: [
        ["Fri 11 Sep", "Tbilisi -> Paris", "Georgian Airways, 11:20 AM-2:40 PM, TBS-CDG, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("TBS-CDG", "2026-09-11")],
        ["Tue 15 Sep", "Paris -> Stockholm", "Norwegian Air Sweden, 12:25 PM-3:05 PM, CDG-ARN, nonstop", "$129", "Base $84 + estimated 20kg checked bag $45", flightUrl("CDG-ARN", "2026-09-15")],
        ["Sun 20 Sep", "Stockholm -> Warsaw", "LOT Polish Airlines, 7:40 AM-9:25 AM, ARN-WAW, nonstop", "$160", "Base $115 + estimated 20kg checked bag $45", flightUrl("ARN-WAW", "2026-09-20")],
        ["Mon 28 Sep", "Warsaw -> Paris", "Wizz Air, 6:05 AM-8:40 AM, WAW-ORY, nonstop", "$98", "Base $53 + estimated 20kg checked bag $45", flightUrl("WAW-ORY", "2026-09-28")],
        ["Tue 29 Sep", "Paris -> Tbilisi", "Georgian Airways, 3:40 PM-10:00 PM, CDG-TBS, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("CDG-TBS", "2026-09-29")]
      ]
    },
    {
      id: "poland-long",
      name: "Poland 5",
      range: "13-27 Sep",
      total: "$1,011",
      route: ["Tbilisi", "Paris", "Stockholm", "Warsaw", "Paris", "Tbilisi"],
      months: ["2026-09"],
      stays: [
        ["2026-09-13", "2026-09-15", "france"],
        ["2026-09-16", "2026-09-19", "sweden"],
        ["2026-09-20", "2026-09-24", "poland"],
        ["2026-09-25", "2026-09-26", "france"]
      ],
      travels: [
        ["2026-09-13", "TBS-PAR"],
        ["2026-09-16", "PAR-STO"],
        ["2026-09-20", "STO-WAW"],
        ["2026-09-25", "WAW-PAR"],
        ["2026-09-27", "PAR-TBS"]
      ],
      flights: [
        ["Sun 13 Sep", "Tbilisi -> Paris", "Georgian Airways, 11:20 AM-2:40 PM, TBS-CDG, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("TBS-CDG", "2026-09-13")],
        ["Wed 16 Sep", "Paris -> Stockholm", "Norwegian Air Sweden, 12:25 PM-3:05 PM, CDG-ARN, nonstop", "$129", "Base $84 + estimated 20kg checked bag $45", flightUrl("CDG-ARN", "2026-09-16")],
        ["Sun 20 Sep", "Stockholm -> Warsaw", "LOT Polish Airlines, 7:40 AM-9:25 AM, ARN-WAW, nonstop", "$160", "Base $115 + estimated 20kg checked bag $45", flightUrl("ARN-WAW", "2026-09-20")],
        ["Fri 25 Sep", "Warsaw -> Paris", "Wizz Air, 6:05 AM-8:40 AM, WAW-ORY, nonstop", "$92", "Base $47 + estimated 20kg checked bag $45", flightUrl("WAW-ORY", "2026-09-25")],
        ["Sun 27 Sep", "Paris -> Tbilisi", "Georgian Airways, 3:40 PM-10:00 PM, CDG-TBS, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("CDG-TBS", "2026-09-27")]
      ]
    },
    {
      id: "poland-first",
      name: "Poland First",
      range: "11-27 Sep",
      total: "$1,069",
      route: ["Tbilisi", "Paris", "Warsaw", "Stockholm", "Paris", "Tbilisi"],
      months: ["2026-09"],
      stays: [
        ["2026-09-11", "2026-09-14", "france"],
        ["2026-09-15", "2026-09-17", "poland"],
        ["2026-09-18", "2026-09-21", "sweden"],
        ["2026-09-22", "2026-09-26", "france"]
      ],
      travels: [
        ["2026-09-11", "TBS-PAR"],
        ["2026-09-15", "PAR-WAW"],
        ["2026-09-18", "WAW-STO"],
        ["2026-09-22", "STO-PAR"],
        ["2026-09-27", "PAR-TBS"]
      ],
      flights: [
        ["Fri 11 Sep", "Tbilisi -> Paris", "Georgian Airways, 11:20 AM-2:40 PM, TBS-CDG, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("TBS-CDG", "2026-09-11")],
        ["Tue 15 Sep", "Paris -> Warsaw", "LOT Polish Airlines, 4:40 PM-6:55 PM, CDG-WAW, nonstop", "$145", "Base $100 + estimated 20kg checked bag $45", flightUrl("CDG-WAW", "2026-09-15")],
        ["Fri 18 Sep", "Warsaw -> Stockholm", "LOT Polish Airlines, 5:35 AM-9:50 AM, WAW-ARN, 1 stop CPH", "$165", "Base $120 + estimated 20kg checked bag $45", flightUrl("WAW-ARN", "2026-09-18")],
        ["Tue 22 Sep", "Stockholm -> Paris", "Air France, 5:55 AM-8:45 AM, ARN-CDG, nonstop", "$129", "Base $84 + estimated 20kg checked bag $45", flightUrl("ARN-CDG", "2026-09-22")],
        ["Sun 27 Sep", "Paris -> Tbilisi", "Georgian Airways, 3:40 PM-10:00 PM, CDG-TBS, nonstop", "$315", "Researched fare estimate; checked bag depends on fare", flightUrl("CDG-TBS", "2026-09-27")]
      ]
    }
  ];


  window.TRIP_DATA = {
    places,
    legColors,
    hotelEstimate,
    anchorEventDate,
    connectionNotes,
    copy,
    options
  };
})();
