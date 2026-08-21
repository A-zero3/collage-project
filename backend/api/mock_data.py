"""
Mock data for Phase 1 — lives in memory, no database.
Phase 2 replaces these dicts with Django ORM querysets.
All coordinates are in the Kathmandu Valley area.
"""

import uuid
from datetime import datetime, timezone

# ── Stops ─────────────────────────────────────────────────────────────────────

STOPS = {
    1:  {"id": 1,  "name": "Ratna Park",          "name_ne": "रत्न पार्क",         "lat": 27.7041, "lng": 85.3145, "sequence": 1},
    2:  {"id": 2,  "name": "Shahid Gate",          "name_ne": "शहीद गेट",           "lat": 27.7055, "lng": 85.3175, "sequence": 2},
    3:  {"id": 3,  "name": "Kalanki",              "name_ne": "कलंकी",              "lat": 27.6933, "lng": 85.2792, "sequence": 3},
    4:  {"id": 4,  "name": "Koteshwor",            "name_ne": "कोटेश्वर",           "lat": 27.6773, "lng": 85.3465, "sequence": 4},
    5:  {"id": 5,  "name": "Suryabinayak",         "name_ne": "सूर्यबिनायक",        "lat": 27.6621, "lng": 85.3848, "sequence": 5},
    6:  {"id": 6,  "name": "Balaju",               "name_ne": "बालाजु",             "lat": 27.7345, "lng": 85.2978, "sequence": 6},
    7:  {"id": 7,  "name": "Maharajgunj",          "name_ne": "महाराजगन्ज",         "lat": 27.7344, "lng": 85.3299, "sequence": 7},
    8:  {"id": 8,  "name": "Chabahil",             "name_ne": "चाबहिल",             "lat": 27.7192, "lng": 85.3456, "sequence": 8},
    9:  {"id": 9,  "name": "Boudha",               "name_ne": "बौद्ध",              "lat": 27.7215, "lng": 85.3622, "sequence": 9},
    10: {"id": 10, "name": "Pashupatinath",        "name_ne": "पशुपतिनाथ",          "lat": 27.7105, "lng": 85.3488, "sequence": 10},
    11: {"id": 11, "name": "Thamel",               "name_ne": "थमेल",               "lat": 27.7150, "lng": 85.3123, "sequence": 11},
    12: {"id": 12, "name": "New Bus Park",         "name_ne": "नयाँ बस पार्क",      "lat": 27.7388, "lng": 85.3211, "sequence": 12},
}

# ── Routes ────────────────────────────────────────────────────────────────────

ROUTES = [
    {
        "id": 1,
        "name": "Ring Road (Clockwise)",
        "name_ne": "रिङ रोड (घडी दिशामा)",
        "description": "Circles Kathmandu Valley on the Ring Road, clockwise direction.",
        "description_ne": "काठमाडौं उपत्यकाको रिङ रोडमा घडीको दिशामा परिक्रमा गर्दछ।",
        "stops": [STOPS[1], STOPS[6], STOPS[12], STOPS[7], STOPS[8], STOPS[9], STOPS[4], STOPS[3]],
        "fare_npr": 25,
        "color": "#1A56DB",
    },
    {
        "id": 2,
        "name": "Ring Road (Anti-Clockwise)",
        "name_ne": "रिङ रोड (घडी विपरीत दिशामा)",
        "description": "Circles Kathmandu Valley on the Ring Road, anti-clockwise direction.",
        "description_ne": "काठमाडौं उपत्यकाको रिङ रोडमा घडी विपरीत दिशामा परिक्रमा गर्दछ।",
        "stops": [STOPS[3], STOPS[4], STOPS[9], STOPS[8], STOPS[7], STOPS[12], STOPS[6], STOPS[1]],
        "fare_npr": 25,
        "color": "#E63946",
    },
    {
        "id": 3,
        "name": "Ratna Park – Koteshwor",
        "name_ne": "रत्न पार्क – कोटेश्वर",
        "description": "Central Kathmandu to Koteshwor via Teku and Tripureshwor.",
        "description_ne": "केन्द्रीय काठमाडौंबाट तेकु र त्रिपुरेश्वर हुँदै कोटेश्वर।",
        "stops": [STOPS[1], STOPS[2], STOPS[11], STOPS[10], STOPS[4]],
        "fare_npr": 20,
        "color": "#2A9D5C",
    },
    {
        "id": 4,
        "name": "Boudha – Kalanki Express",
        "name_ne": "बौद्ध – कलंकी एक्सप्रेस",
        "description": "Fast cross-valley route from Boudha to Kalanki.",
        "description_ne": "बौद्धबाट कलंकीसम्म द्रुत उपत्यका मार्ग।",
        "stops": [STOPS[9], STOPS[8], STOPS[7], STOPS[12], STOPS[6], STOPS[1], STOPS[3]],
        "fare_npr": 30,
        "color": "#F4A261",
    },
]

ROUTES_BY_ID = {r["id"]: r for r in ROUTES}

# ── Vehicles ──────────────────────────────────────────────────────────────────

VEHICLES = [
    {"id": 1, "plate": "BA 1 KHA 1234", "route_id": 1, "lat": 27.7050, "lng": 85.3155, "bearing": 45,  "speed_kmh": 22, "eta_seconds": 180, "status": "on_route"},
    {"id": 2, "plate": "BA 2 KHA 5678", "route_id": 1, "lat": 27.7320, "lng": 85.2990, "bearing": 90,  "speed_kmh": 18, "eta_seconds": 420, "status": "on_route"},
    {"id": 3, "plate": "BA 3 KHA 9012", "route_id": 2, "lat": 27.6950, "lng": 85.2820, "bearing": 270, "speed_kmh": 30, "eta_seconds": 90,  "status": "on_route"},
    {"id": 4, "plate": "BA 4 KHA 3456", "route_id": 2, "lat": 27.7180, "lng": 85.3430, "bearing": 180, "speed_kmh": 0,  "eta_seconds": 600, "status": "stopped"},
    {"id": 5, "plate": "BA 5 KHA 7890", "route_id": 3, "lat": 27.7100, "lng": 85.3200, "bearing": 120, "speed_kmh": 25, "eta_seconds": 240, "status": "on_route"},
    {"id": 6, "plate": "BA 6 KHA 2345", "route_id": 4, "lat": 27.7200, "lng": 85.3600, "bearing": 270, "speed_kmh": 35, "eta_seconds": 150, "status": "on_route"},
]

VEHICLES_BY_ID = {v["id"]: v for v in VEHICLES}

# ── Traffic / Road Issues ─────────────────────────────────────────────────────

TRAFFIC = [
    {"id": 1, "category": "congestion",    "description": "Heavy traffic near Koteshwor crossroads.",       "description_ne": "कोटेश्वर चोकमा भारी ट्राफिक।",                      "lat": 27.6780, "lng": 85.3460, "severity": "high",   "reported_at": "2026-08-21T10:00:00Z"},
    {"id": 2, "category": "construction",  "description": "Road widening work on Balaju-Bypass.",           "description_ne": "बालाजु बाइपासमा सडक विस्तार कार्य।",                "lat": 27.7350, "lng": 85.2985, "severity": "medium", "reported_at": "2026-08-21T08:30:00Z"},
    {"id": 3, "category": "accident",      "description": "Minor vehicle collision near Maharajgunj.",      "description_ne": "महाराजगन्ज नजिक सानो सवारी दुर्घटना।",             "lat": 27.7340, "lng": 85.3300, "severity": "medium", "reported_at": "2026-08-21T09:15:00Z"},
    {"id": 4, "category": "road_damage",   "description": "Large pothole on Chabahil-Boudha road.",         "description_ne": "चाबहिल-बौद्ध सडकमा ठूलो खाल्डो।",                 "lat": 27.7205, "lng": 85.3540, "severity": "high",   "reported_at": "2026-08-21T07:45:00Z"},
    {"id": 5, "category": "flooding",      "description": "Water-logging near Kalanki due to monsoon rain.", "description_ne": "मनसुन वर्षाका कारण कलंकी नजिक जलजमाव।",           "lat": 27.6940, "lng": 85.2800, "severity": "high",   "reported_at": "2026-08-21T06:00:00Z"},
]

# ── Events ────────────────────────────────────────────────────────────────────

EVENTS = [
    {
        "id": "evt-1",
        "user": {
            "id": "u-1",
            "full_name": "Anup Sharma",
            "photo_url": "https://i.pravatar.cc/150?u=anup",
        },
        "category": "traffic",
        "title": "Chabahil-Chowk: Heavy Congestion",
        "description": "An emergency pipeline repair has blocked one lane heading to Boudha. Expect delays of 20-30 mins.",
        "image_url": "https://images.unsplash.com/photo-1545147986-a9d6f210df77?q=80&w=500&auto=format&fit=crop",
        "likes": 24,
        "comments_count": 5,
        "created_at": "2026-08-21T10:00:00Z",
        "is_urgent": True,
    },
    {
        "id": "evt-2",
        "user": {
            "id": "u-2",
            "full_name": "Niranjan Thapa",
            "photo_url": "https://i.pravatar.cc/150?u=niranjan",
        },
        "category": "road_issue",
        "title": "Huge Pothole near Gwarko Flyover",
        "description": "Major hazard for two-wheelers right at the descent of the Gwarko flyover structure. Please drive carefully!",
        "image_url": "https://images.unsplash.com/photo-1596739040847-2c131a38196d?q=80&w=500&auto=format&fit=crop",
        "likes": 12,
        "comments_count": 3,
        "created_at": "2026-08-21T09:15:00Z",
    },
]

# ── Reports (user-submitted) ──────────────────────────────────────────────────

# In-memory store — survives process lifetime only.
# Phase 2: replace with Django ORM + Postgres.
_REPORTS_STORE = [
    {"id": "rpt-001", "user_id": "mock_user", "category": "road_damage",  "description": "Deep pothole outside Ratna Park entrance.", "description_ne": "रत्न पार्क प्रवेशद्वार बाहिर गहिरो खाल्डो।", "lat": 27.7045, "lng": 85.3148, "status": "verified", "created_at": "2026-08-20T14:00:00Z", "photo_url": None},
    {"id": "rpt-002", "user_id": "mock_user", "category": "construction", "description": "Unmarked construction blocking cycle lane.",  "description_ne": "साइकल लेन थुन्ने अचिह्नित निर्माण।",          "lat": 27.7155, "lng": 85.3128, "status": "pending",  "created_at": "2026-08-21T08:00:00Z", "photo_url": None},
    {"id": "rpt-003", "user_id": "mock_user", "category": "flooding",     "description": "Street flooded near Thamel junction.",        "description_ne": "थमेल जङ्सन नजिक सडक जलमग्न।",               "lat": 27.7148, "lng": 85.3120, "status": "rejected", "created_at": "2026-08-21T11:00:00Z", "photo_url": None},
]


def get_all_reports():
    return list(_REPORTS_STORE)


def get_reports_by_user(user_id: str):
    return [r for r in _REPORTS_STORE if r["user_id"] == user_id]


def create_report(data: dict) -> dict:
    report = {
        "id": f"rpt-{uuid.uuid4().hex[:8]}",
        "user_id": data.get("user_id", "mock_user"),
        "category": data["category"],
        "description": data.get("description", ""),
        "description_ne": data.get("description_ne", ""),
        "lat": float(data["lat"]),
        "lng": float(data["lng"]),
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "photo_url": data.get("photo_url", None),
    }
    _REPORTS_STORE.append(report)
    return report
