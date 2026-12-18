[← All projects](../../README.md)

# EyeVoice

**Lets people who cannot speak or move communicate and control their room with their eyes and a webcam.**
Team C.A.R.E. · 2026 · Prototype

| Quick needs | Gaze keyboard |
| --- | --- |
| ![Main menu with large buttons](media/1.jpg) | ![Gaze keyboard](media/2.jpg) |

*The screens show the name VoiceEye, which is the same app.*

## The problem

Someone with quadriplegia who also cannot speak may have no way to ask for water or say that something hurts. EyeVoice uses the movement they still have: their eyes.

## How it works

```mermaid
flowchart LR
  A[Webcam] --> B[MediaPipe Face Mesh] --> C[Gaze and blink] --> D[Look to choose, blink to select]
  D --> E[Speech]
  D --> F[Telegram message to family]
  D --> G[ESP8266: lights and fan]
  D --> H[C.A.R.E. Guardian: request to caregiver]
```

## What the user can do

| Screen | Use |
| --- | --- |
| Quick needs | Ask for the bathroom, food, water, or help with pain |
| Keyboard mode | Type by looking, then have the text spoken aloud |
| Message members | Send a Telegram message to family |
| Smart home | Switch lights and fans through an ESP8266 |
| YouTube mode | Search for and play videos |
| Recalibrate | Set up gaze tracking again |

## Design choices

- **Large buttons.** Gaze is less precise than a mouse, so the main screen has a few big targets.
- **Look, then blink.** Looking only chooses. A blink confirms, so a glance does not trigger an action.
- **Runs in a browser.** It uses a webcam instead of special eye-tracking hardware.

EyeVoice is designed to work with [C.A.R.E. Guardian](../care-guardian/README.md), the caregiver dashboard.

---

*This page is a project write-up. The code is not included in this repository.*
