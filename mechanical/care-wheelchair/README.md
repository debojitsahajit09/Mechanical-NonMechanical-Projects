[← All projects](../../README.md)


# C.A.R.E. Wheelchair

**A wheelchair driven by tilting the head, for people who cannot use a joystick.**
Team C.A.R.E. · 2025 to now · My role: co-founder and software lead

![C.A.R.E. Wheelchair V3](media/v3-3.jpg)

## The problem

A powered wheelchair usually needs a joystick, and a joystick is no use to someone who cannot move their hands. Imported alternatives cost more than most families in Bangladesh can pay. We wanted one that could be built from parts available locally.

## How V3 works

```mermaid
flowchart LR
  A[Head movement] --> B[IMU and controller on the rider]
  B -- ESP-NOW --> C[Controller on the chair]
  C --> D[2 x BTS7960 drivers]
  D --> E[Left and right 24 V motors]
  F[Health sensors] --> G[ESP8266]
  G -- MQTT --> H[C.A.R.E. Guardian dashboard]
```

| Part | Choice |
| --- | --- |
| Drive | 24 V differential drive |
| Motor drivers | 2 × BTS7960 |
| Battery | 24 V 18 Ah LiFePO4 |
| Controllers | ESP32 and ESP8266 |
| Wireless link | ESP-NOW, directly between controllers, with no router needed |
| Input | Head and body tilt, read by an IMU |
| Monitoring | Heart rate, SpO2, temperature, humidity, GPS |

▶ [Video: driving V3 by head tilt, WRO Bangladesh 2026](media/v3-head-control.mp4)

| Drive unit and control box | Frame |
| --- | --- |
| ![Rear of V3 with control box](media/v3-2.jpg) | ![V3 from the front](media/v3-1.jpg) |

## How it developed

### V1, May 2025: make it move

Motor control with joystick input and relay-based direction control, built as a small prototype.

| Prototype | Wiring |
| --- | --- |
| ![V1 prototype](media/v1-1.jpg) | ![V1 wiring](media/v1-2.jpg) |

▶ [Video: V1 test run](media/v1-test-run.mp4)

### V2, December 2025: remove the joystick

The controller moved into a cap, so head tilt steers the chair over ESP-NOW. V2 also added obstacle avoidance and an emergency SMS with GPS coordinates. The chair shown here is a scale model.

| Scale model with obstacle sensor | Cap controller |
| --- | --- |
| ![V2 model](media/v2-1.jpg) | ![V2 cap](media/v2-2.jpg) |

### V3, 2026: full size, and aware of the rider

Head control on a full-size wheelchair, plus health monitoring and a [caregiver dashboard](../../non-mechanical/care-guardian/README.md). [ORION](../../non-mechanical/orion/README.md), a voice assistant, is being adapted to run on the chair.

## Results

- Bronze Medal, World Robot Games 2026 international finals, Japan
- 6th of 32 projects, APICTA Awards 2025, Taiwan (Inclusion & Community Services)
- Gold Medal, WRO Bangladesh 2026 national round (Future Innovators, Senior)

Certificates and photos: [achievements](https://www.debojitsaha.me/achievements)

## Building it

| Assembly | Buying motors | In the lab at BUET |
| --- | --- | --- |
| ![Team building the wheelchair](media/team-build.jpg) | ![Team buying motors](media/buying-motors.jpg) | ![Team in the BUET lab](media/buet-lab.jpg) |

## Source

The dashboard code is in [`non-mechanical/care-guardian/source`](../../non-mechanical/care-guardian/source). The wheelchair firmware is not published in this repository yet.

> This is a student research prototype, not a certified medical device.
