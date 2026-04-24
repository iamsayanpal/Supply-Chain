const mockShipments = [
  {
    id: "SHP-1001",
    origin: "Mumbai (JNPT)",
    destination: "Dubai",
    status: "on_track",
    currentLocation: { lat: 21.5, lng: 65.5 }, // Arabian Sea
    eta: "2026-05-01T10:00:00Z",
    delay_hours: 0,
    route: ["Mumbai (JNPT)", "Dubai"],
    riskFactors: []
  },
  {
    id: "SHP-1002",
    origin: "Chennai",
    destination: "Singapore",
    status: "at_risk",
    currentLocation: { lat: 9.5, lng: 88.5 }, // Bay of Bengal
    eta: "2026-04-28T14:30:00Z",
    delay_hours: 12,
    route: ["Chennai", "Singapore"],
    riskFactors: ["Weather Warning: Typhoon forming near Andaman Sea"]
  },
  {
    id: "SHP-1003",
    origin: "Nhava Sheva",
    destination: "Rotterdam",
    status: "on_track",
    currentLocation: { lat: 15.0, lng: 60.0 },
    eta: "2026-05-15T08:00:00Z",
    delay_hours: 0,
    route: ["Nhava Sheva", "Suez Canal", "Rotterdam"],
    riskFactors: []
  },
  {
    id: "SHP-1004",
    origin: "Mumbai (JNPT)",
    destination: "Shanghai",
    status: "disrupted",
    currentLocation: { lat: 6.0, lng: 80.0 }, // Near Sri Lanka
    eta: "2026-05-10T12:00:00Z",
    delay_hours: 48,
    route: ["Mumbai (JNPT)", "Singapore", "Shanghai"],
    riskFactors: ["Port Congestion at transshipment hub", "Vessel Engine Maintenance"]
  },
  {
    id: "SHP-1005",
    origin: "Chennai",
    destination: "Dubai",
    status: "on_track",
    currentLocation: { lat: 12.0, lng: 70.0 },
    eta: "2026-05-03T09:00:00Z",
    delay_hours: 0,
    route: ["Chennai", "Dubai"],
    riskFactors: []
  },
  {
    id: "SHP-1006",
    origin: "Nhava Sheva",
    destination: "Singapore",
    status: "at_risk",
    currentLocation: { lat: 5.5, lng: 95.0 }, // Malacca Strait
    eta: "2026-04-27T18:00:00Z",
    delay_hours: 8,
    route: ["Nhava Sheva", "Singapore"],
    riskFactors: ["High Traffic Volume in Strait"]
  },
  {
    id: "SHP-1007",
    origin: "Mumbai (JNPT)",
    destination: "Rotterdam",
    status: "on_track",
    currentLocation: { lat: -25.0, lng: 45.0 }, // Near Madagascar (Cape Route)
    eta: "2026-05-20T10:00:00Z",
    delay_hours: 0,
    route: ["Mumbai (JNPT)", "Cape of Good Hope", "Rotterdam"],
    riskFactors: []
  },
  {
    id: "SHP-1008",
    origin: "Chennai",
    destination: "Shanghai",
    status: "on_track",
    currentLocation: { lat: 18.0, lng: 115.0 }, // South China Sea
    eta: "2026-05-05T14:00:00Z",
    delay_hours: 0,
    route: ["Chennai", "Singapore", "Shanghai"],
    riskFactors: []
  },
  {
    id: "SHP-1009",
    origin: "Nhava Sheva",
    destination: "Dubai",
    status: "disrupted",
    currentLocation: { lat: 24.0, lng: 58.0 }, // Gulf of Oman
    eta: "2026-04-26T16:00:00Z",
    delay_hours: 24,
    route: ["Nhava Sheva", "Dubai"],
    riskFactors: ["Customs Clearance Delay", "Missing Documentation"]
  },
  {
    id: "SHP-1010",
    origin: "Mumbai (JNPT)",
    destination: "Singapore",
    status: "on_track",
    currentLocation: { lat: 8.0, lng: 76.0 },
    eta: "2026-04-29T11:00:00Z",
    delay_hours: 0,
    route: ["Mumbai (JNPT)", "Singapore"],
    riskFactors: []
  },
  {
    id: "SHP-1011",
    origin: "Chennai",
    destination: "Rotterdam",
    status: "at_risk",
    currentLocation: { lat: 13.0, lng: 50.0 }, // Gulf of Aden
    eta: "2026-05-18T09:00:00Z",
    delay_hours: 15,
    route: ["Chennai", "Suez Canal", "Rotterdam"],
    riskFactors: ["Geopolitical Tensions in Red Sea"]
  },
  {
    id: "SHP-1012",
    origin: "Nhava Sheva",
    destination: "Shanghai",
    status: "on_track",
    currentLocation: { lat: 25.0, lng: 122.0 }, // East China Sea
    eta: "2026-05-02T15:00:00Z",
    delay_hours: 0,
    route: ["Nhava Sheva", "Shanghai"],
    riskFactors: []
  },
  {
    id: "SHP-1013",
    origin: "Mumbai (JNPT)",
    destination: "Dubai",
    status: "on_track",
    currentLocation: { lat: 20.0, lng: 68.0 },
    eta: "2026-05-01T12:00:00Z",
    delay_hours: 0,
    route: ["Mumbai (JNPT)", "Dubai"],
    riskFactors: []
  },
  {
    id: "SHP-1014",
    origin: "Chennai",
    destination: "Singapore",
    status: "on_track",
    currentLocation: { lat: 10.0, lng: 90.0 },
    eta: "2026-04-28T16:00:00Z",
    delay_hours: 0,
    route: ["Chennai", "Singapore"],
    riskFactors: []
  },
  {
    id: "SHP-1015",
    origin: "Nhava Sheva",
    destination: "Rotterdam",
    status: "disrupted",
    currentLocation: { lat: 35.0, lng: -15.0 }, // Atlantic Ocean near Morocco
    eta: "2026-05-16T10:00:00Z",
    delay_hours: 36,
    route: ["Nhava Sheva", "Rotterdam"],
    riskFactors: ["Severe Storms in North Atlantic", "Vessel Rerouting"]
  },
  {
    id: "SHP-1016",
    origin: "Mumbai (JNPT)",
    destination: "Shanghai",
    status: "on_track",
    currentLocation: { lat: 22.0, lng: 118.0 },
    eta: "2026-05-04T08:00:00Z",
    delay_hours: 0,
    route: ["Mumbai (JNPT)", "Shanghai"],
    riskFactors: []
  },
  {
    id: "SHP-1017",
    origin: "Chennai",
    destination: "Dubai",
    status: "at_risk",
    currentLocation: { lat: 16.0, lng: 65.0 },
    eta: "2026-05-04T14:00:00Z",
    delay_hours: 5,
    route: ["Chennai", "Dubai"],
    riskFactors: ["Minor Equipment Malfunction"]
  },
  {
    id: "SHP-1018",
    origin: "Nhava Sheva",
    destination: "Singapore",
    status: "on_track",
    currentLocation: { lat: 7.0, lng: 85.0 },
    eta: "2026-04-29T10:00:00Z",
    delay_hours: 0,
    route: ["Nhava Sheva", "Singapore"],
    riskFactors: []
  },
  {
    id: "SHP-1019",
    origin: "Mumbai (JNPT)",
    destination: "Rotterdam",
    status: "on_track",
    currentLocation: { lat: 45.0, lng: -5.0 }, // Bay of Biscay
    eta: "2026-05-14T12:00:00Z",
    delay_hours: 0,
    route: ["Mumbai (JNPT)", "Suez Canal", "Rotterdam"],
    riskFactors: []
  },
  {
    id: "SHP-1020",
    origin: "Chennai",
    destination: "Shanghai",
    status: "disrupted",
    currentLocation: { lat: 1.3, lng: 103.8 }, // At Singapore Port
    eta: "2026-05-08T09:00:00Z",
    delay_hours: 72,
    route: ["Chennai", "Singapore", "Shanghai"],
    riskFactors: ["Labour Strike at Port", "Missed Connection Window"]
  }
];

export default mockShipments;
