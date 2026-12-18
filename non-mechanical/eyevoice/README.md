[← All projects](../../README.md)


# EyeVoice

**Lets people who cannot speak or move communicate and control their room with their eyes and a webcam.**
Team C.A.R.E. · 2026 · Prototype

| Quick needs | Gaze keyboard |
| --- | --- |
| ![Main menu](media/1.jpg) | ![Gaze keyboard](media/2.jpg) |

*The screens show the name VoiceEye, which is the same app.*

## How it works

```mermaid
flowchart LR
  A[Webcam] --> B[MediaPipe Face Mesh] --> C[Gaze and blink] --> D[Look to choose, blink to select]
  D --> E[Speech]
  D --> F[Telegram message to family]
  D --> G[ESP8266: lights and fan]
```

Gaze tracking runs in the browser with a webcam. The main screen has large buttons for bathroom, food, water and pain/help, and a gaze keyboard speaks typed text aloud.

## Source

The code is not published in this repository yet. This page documents the design and shows the build.
