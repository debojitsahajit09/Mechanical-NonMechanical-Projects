[← All projects](../../README.md)

# AeroVolt

**Harvesting ambient radio-wave energy for low-power devices.**
Team Damn Damians · 2025

![AeroVolt prototype with labelled antenna, half-wave rectifier, Arduino Uno and LCD](media/prototype.jpg)

## The idea

Phones, routers and broadcast towers fill the air with radio waves. AeroVolt asks how much of that energy can be collected, and whether it could ever support a device where changing the battery is difficult.

## How it works

```mermaid
flowchart LR
  A[Antenna] --> B[Half-wave rectifier] --> C[Arduino Uno] --> D[16x2 LCD]
```

| Part | Purpose |
| --- | --- |
| Antenna | Picks up radio waves as a very small alternating signal |
| Half-wave rectifier | Turns that signal into direct current |
| Arduino Uno | Reads the output |
| 16x2 LCD | Displays it |

## The analysis behind it

- RF power calculation
- Feasibility analysis
- Simulation of the harvesting circuit in Simulink

The main difficulty with this approach is scale: the power available from ambient radio waves is very small. That is why the feasibility analysis matters as much as the circuit.

## Where it led

AeroVolt became the starting point for my independent research into [RF-assisted pacemakers](https://www.debojitsaha.me/research#rf-pacemaker), which asks whether harvested energy could supplement an implant's battery. That research is in the circuit-simulation phase and has no published results yet.

---

*This page is a project write-up. The code is not included in this repository.*
