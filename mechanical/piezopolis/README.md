[← All projects](../../README.md)

# PiezoPolis

**A model complex whose walkways and road turn footsteps and vibration into electricity.**
School project team, Rajbari · 2024

![First test board, labelled Foot Step Energy Harvesting](media/1.jpg)

## The idea

People and vehicles press on floors and roads all day, and that energy is lost. A piezoelectric disc produces a small voltage each time it is pressed. PiezoPolis places these discs where people walk and traffic passes, then stores what they produce.

## How it works

```mermaid
flowchart LR
  A[Footsteps and traffic] --> B[Piezoelectric discs] --> C[Storage] --> D[Regulated output] --> E[Loads such as street lights]
```

## How it was built

**1. Test board.** A small board with several piezo discs, a battery holder and an LCD, with a multimeter beside it.

**2. Road model.** Discs run along the centre of a model road and up a set of steps.

| The road model | Close-up |
| --- | --- |
| ![Debojit holding the road model](media/2.jpg) | ![Road model with piezo discs, controller and street lights](media/3.jpg) |

| Part in the photo | Purpose |
| --- | --- |
| Piezo discs on the road and steps | Generate a voltage under pressure |
| "Power House" section with a converter module | Regulates the output |
| Arduino and 16x2 LCD | Control and display |
| LED street lights | Show the energy being used |

**3. Digital Shopping Complex.** The energy system was built into a larger model with a road, footbridge and shops, together with the [Fire Mitigation System](../fire-mitigation/README.md).

![Team with the Digital Shopping Complex at the national fair](media/4.jpg)

## Where it was shown

The complex represented Rajbari district in the Special Group at the 45th National Science & Technology Fair 2024 in Dhaka.

---

*This page is a project write-up. The code is not included in this repository.*
