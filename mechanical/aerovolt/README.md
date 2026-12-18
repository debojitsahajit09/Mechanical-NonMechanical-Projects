[← All projects](../../README.md)


# AeroVolt

**Harvesting ambient radio-wave energy for low-power devices.**
Team Damn Damians · 2025

![AeroVolt prototype with antenna, rectifier, Arduino Uno and LCD](media/prototype.jpg)

## The idea

Radio signals are around us all the time. AeroVolt asks how much of that energy can be collected, and whether it could ever support a device where changing the battery is difficult.

## How it works

```mermaid
flowchart LR
  A[Antenna] --> B[Half-wave rectifier] --> C[Arduino Uno] --> D[16x2 LCD]
```

The work covers an RF power calculation, a feasibility analysis and a simulation of the harvesting circuit in Simulink.

## Where it led

AeroVolt became the starting point for my independent research into [RF-assisted pacemakers](https://www.debojitsaha.me/research#rf-pacemaker). That research is in the circuit-simulation phase and has no published results yet.

## Source

The Arduino code and Simulink files are not published in this repository yet. This page documents the design and shows the build.
