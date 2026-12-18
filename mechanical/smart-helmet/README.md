[← All projects](../../README.md)

# 3-in-1 Smart Helmet

**A motorcycle helmet that checks the rider, detects a crash and sends for help.**
Rajbari Govt. High School, Class 10 · 2023 · Team of three

| Helmet with a sensor on the visor | Control box and our team sheet |
| --- | --- |
| ![Helmet with a sensor board mounted on the visor](media/1.jpg) | ![Control box with LCD, buzzer, relay and motor](media/2.jpg) |

## The problem

Two things make a motorcycle crash worse: a rider who should not have been riding, and help that arrives late because nobody knows where the crash happened. We tried to deal with both in one helmet.

## What it does

| Function | How |
| --- | --- |
| **Alcohol lock** | An alcohol sensor checks the rider's breath. If alcohol is detected, the motorcycle does not start. |
| **Crash detection** | An accelerometer looks for the sudden movement of an accident. |
| **Location alert** | After a crash, a GSM/GPS module sends the location by SMS. |

## How it works

```mermaid
flowchart LR
  A[Alcohol sensor] --> C[Arduino]
  B[Accelerometer] --> C
  C --> D[Relay: allow or block the motor]
  C --> E[LCD and buzzer warnings]
  C --> F[GSM/GPS: location SMS]
```

## The prototype

The electronics sit in a clear box beside the helmet, joined by a cable. You can see the Arduino, a 16x2 LCD, a buzzer, a relay, and a small geared motor with a wheel.

---

*This page is a project write-up. The code is not included in this repository.*
