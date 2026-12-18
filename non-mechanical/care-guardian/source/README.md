# C.A.R.E Guardian

Guardian-side caregiver app for Team C.A.R.E.'s smart assistive wheelchair.
**C.A.R.E** = Controlled Assistive Responsive Equipment.

Premium, commercial-style UI over the existing ESP8266 → MQTT → browser
pipeline. Built so it looks and feels like a real healthcare / assistive-tech
product, not a student dashboard.

## Stack

Next.js 14 (App Router) + TypeScript + Tailwind CSS + `mqtt` (MQTT-over-WebSocket) + `lucide-react`.

## Getting started

```bash
npm install
# edit .env.local with your broker's WebSocket URL if different
npm run dev
```

Open http://localhost:3000. The project ships pointed at the public
`broker.hivemq.com` test broker on the `wheelchair/data` topic so it runs
out of the box; point it at your own broker for real use (see below).

## What's real vs. UI-only (this version)

**Real, connected to the existing ESP8266/MQTT backend:**
- Live heart rate, SpO2, room temperature, humidity, device/motor
  temperature and GPS, parsed from the exact `wheelchair/data` payload
  (`hr`, `spo2`, `roomTemp`, `hum`, `engineTemp`, `lat`, `lng`)
- MQTT connect/disconnect/error states, automatic reconnect, and an
  independent "offline" detector based on time since the last message
  (`lib/mqtt`, `hooks/useMQTT.ts`, `context/CareDataContext.tsx`)
- Threshold-based alerts derived from that live data (`hooks/useAlerts.ts`)
- A rolling in-session history of the last ~48 samples, used for the trend
  charts and the History page
- Demo Mode - a clearly-labeled local simulator you can switch to from
  Settings when no broker is reachable; it never blends with live data

**UI-only / placeholder for this version** (structured so a real backend
can be wired in later without changing the design):
- Wheelchair remote drive controls, enable/disable, operating mode
- Patient <-> guardian requests (water, food, bathroom, assistance, call,
  emergency, general) - simulate one from Alerts -> Patient requests
- Camera / Live Monitor - never shows a feed as "LIVE" unless actually
  connected
- Home Automation (lights, fan, AC) and the indoor floor-plan location view
- Guardian/patient profiles and emergency contacts

See `context/ControlsContext.tsx` for all of the placeholder state - it is
kept completely separate from `context/CareDataContext.tsx` (the real MQTT
data layer) so the two can never be confused.

## Connecting your ESP8266's MQTT broker

Browsers can only speak MQTT over **WebSocket**, not raw TCP. You need a
broker with a WebSocket listener, e.g.:

- Mosquitto with a `listener 8083` (or 8884 for TLS) block using
  `protocol websockets` in `mosquitto.conf`
- A managed broker (HiveMQ Cloud, EMQX Cloud, etc.) - these expose a WS/WSS
  URL out of the box

Set it in `.env.local`:

```
NEXT_PUBLIC_MQTT_WS_URL=wss://your-broker-host:8884/mqtt
NEXT_PUBLIC_MQTT_TOPIC=wheelchair/data
NEXT_PUBLIC_MQTT_USERNAME=
```

The ESP8266 firmware needs **no changes** - it keeps publishing to
`wheelchair/data` exactly as before.

**Never put a real broker password in a `NEXT_PUBLIC_` variable** - those
values ship to the browser. For a private/authenticated broker, issue a
scoped, read-only, low-privilege MQTT credential that's safe to expose
client-side, or proxy the connection through a small authenticated
backend/WebSocket relay you control.

## Navigation / pages

| Section | Route | Notes |
|---|---|---|
| Home / Overview | `/` | Vitals, connected home, alerts, emergency control, camera, location - all at a glance |
| Health | `/health` | Live vitals + trend charts + sensor health table |
| Wheelchair | `/device` | Drive controls, emergency stop, mode, enable/disable, motor status (confirm dialogs on dangerous actions) |
| Alerts | `/alerts` | System alerts + patient requests (tabbed) |
| Location | `/location` | Indoor floor-plan + outdoor GPS |
| Home Automation | `/automation` | Lights/fan/AC by room |
| Camera | `/live-monitor` | Multiple camera cards, full-screen mode |
| History | `/history` | Filterable log across health, alerts, requests, wheelchair, battery |
| Settings | `/settings` | Guardian/patient profile, notifications, emergency contacts, monitoring thresholds, advanced/MQTT (hidden by default) |
| More | `/more` | Secondary navigation surface for small screens |

On mobile, the bottom bar keeps Home / Health / Alerts / Camera plus a
"More" sheet for the rest, per a standard adaptive nav pattern.

## Project structure

```
/app                    Next.js App Router pages (one per nav item)
/components/layout       Sidebar, mobile nav, header, page header, nav-items
/components/guardian     Overview dashboard, metric tiles, trend charts
/components/dashboard    MetricCard
/components/shared       StatusBadge, AlertCard, EmptyState, LiveIndicator,
                          ConnectionIndicator, ConfirmDialog
/components/location     LocationMap (OpenStreetMap embed, no API key)
/context                 CareDataContext (real MQTT data) + ControlsContext
                          (placeholder requests/automation/wheelchair extras)
/hooks                   useMQTT, useAlerts
/lib/mqtt                MQTT service layer (client.ts) + demo simulator
/lib                     Threshold/validation logic, formatting utils
/types                   sensor.ts (real data model) + care.ts (UI-only types)
```

MQTT logic lives only in `lib/mqtt` + `hooks/useMQTT.ts`; every page reads
normalized state from `useCareData()` - no component opens its own MQTT
connection.

## Sensor validation

`lib/thresholds.ts` treats missing, `NaN`, or (for HR/SpO2) `0` readings as
**"No data"** rather than a fabricated `0`, since the MAX30100 reports 0
when no finger/contact is detected.

## Not built yet

A real backend for wheelchair drive commands, patient-app requests, camera
streaming, home-automation hardware, and indoor positioning. The types in
`types/care.ts` and the `ControlsContext` are shaped so each of these can be
swapped for a real API without changing any page's design.
