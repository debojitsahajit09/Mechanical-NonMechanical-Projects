[← All projects](../../README.md)


# C.A.R.E. Guardian (BioSync IoT)

**A caregiver dashboard that shows a wheelchair user's vital signs as they arrive from the chair.**
Team C.A.R.E. · 2026 · [Live app](https://care-guardian-topaz.vercel.app/) · [Source](source)

![Overview page running in demo mode](media/overview.png)

*Screenshots use the built-in demo mode with simulated readings. Without a wheelchair connected, the live app shows "Waiting for data". You can turn on demo mode in Settings.*

## How it works

```mermaid
flowchart LR
  A[MAX30100, DHT11, DS18B20, GPS] --> B[ESP8266]
  B -- MQTT: wheelchair/data --> C[Broker]
  C -- MQTT over WebSocket --> D[useMQTT hook]
  D --> E[CareDataContext: validate and compare with thresholds]
  E --> F[Dashboard, alerts, history]
```

## Parts of the code worth reading

| File | Why |
| --- | --- |
| [`lib/thresholds.ts`](source/lib/thresholds.ts) | A missing reading is shown as "no data", never as 0. The MAX30100 reports 0 when no finger is detected, which would otherwise look like a real pulse of 0. |
| [`lib/mqtt/client.ts`](source/lib/mqtt/client.ts) | The single place that talks to the broker |
| [`context/CareDataContext.tsx`](source/context/CareDataContext.tsx) | Live sensor state, kept apart from placeholder features |
| [`types/sensor.ts`](source/types/sensor.ts) | The exact message format the ESP8266 sends |

## What works today

| Working | Interface only, no backend yet |
| --- | --- |
| Heart rate, SpO2, room temperature, humidity, device temperature, GPS | Driving the wheelchair remotely and emergency stop |
| Reconnecting and offline detection | Camera, battery level, indoor location |
| Threshold alerts, trend charts, session history | Smart-home switches, patient requests |

## Run it

```bash
cd non-mechanical/care-guardian/source
npm install
npm run dev
```

Open http://localhost:3000, go to Settings and turn on demo mode. Broker settings are explained in the [source README](source/README.md).

| Health page (demo mode) | Sensor board | ESP8266 code being uploaded |
| --- | --- | --- |
| ![Health page](media/health.png) | ![IoT board](media/iot-board.jpg) | ![ESP8266 coding](media/esp8266-coding.jpg) |

> This is a student prototype, not a medical device. Do not use it for clinical decisions.
