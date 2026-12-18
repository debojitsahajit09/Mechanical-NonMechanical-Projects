[← All projects](../../README.md)

# Autonomous Fire Mitigation System

**Detects a fire, raises an alarm and starts suppression on its own.**
School project team, Rajbari · 2024

![Team with the "Fire Saviour & Smart Energy" model at the national fair](media/fair-2024.jpg)

## The problem

In a crowded market, the first minutes of a fire matter most. A system that waits for a person to notice, call and act loses that time. This one is designed to react by itself.

## How it works

```mermaid
flowchart LR
  A[Multiple fire sensors] --> B[Controller]
  B --> C[1. Alarm]
  B --> D[2. Suppression]
  E[Energy-harvesting supply] --> B
```

1. **Detect.** Several sensors watch for fire, so the system does not depend on only one.
2. **Alert.** The controller raises an alarm.
3. **Suppress.** It starts suppression without waiting for a person.

The controller was programmed in Embedded C.

## The model

We demonstrated it in a scale model of a shopping complex titled "Fire Saviour & Smart Energy". It was paired with the energy-harvesting supply from [PiezoPolis](../piezopolis/README.md).

## Where it was shown

The model represented Rajbari district in the Special Group at the 45th National Science & Technology Fair 2024 in Dhaka.

---

*This page is a project write-up. The code is not included in this repository.*
