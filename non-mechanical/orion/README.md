[← All projects](../../README.md)

# ORION

**A voice assistant for accessibility, in Bangla and English.**
Team C.A.R.E. · 2025 · Being adapted for the [C.A.R.E. Wheelchair](../../mechanical/care-wheelchair/README.md)

## The problem

Phones and smart devices expect people to use their hands. For someone who cannot, speaking is simpler, and it should work in the language they use at home.

## What it does

| Function | Example of use |
| --- | --- |
| Conversation | Talk to the assistant in Bangla or English |
| Task automation | Start a task by voice |
| Smart-system control | Operate connected devices |
| Wheelchair status | Ask about the state of the chair |

## How it works

```mermaid
flowchart LR
  A[Voice in Bangla or English] --> B[Speech to text] --> C[Language model] --> D[Answer or action]
  D --> E[Spoken reply]
  D --> F[Connected devices]
```

It is built with Python and a large language model.

## What is next

We are adapting ORION to run offline on the wheelchair, so the rider can talk to it, call for help and play music.

---

*This page is a project write-up. The code is not included in this repository.*
