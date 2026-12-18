[← All projects](../../README.md)

# Blood4People

**Connects people who need blood with nearby donors in an emergency.**
Independent project · 2025

## The problem

When a patient needs blood urgently, families often search by phone calls and social media posts. The right donor may live nearby, but there is no quick way to find them.

## How it works

```mermaid
flowchart LR
  A[Donor registers] --> B[(Donor database)]
  C[Someone needs blood] --> D[Search]
  B --> D --> E[Nearby matching donors]
```

## Design choices

- **Phone first.** The interface is designed for small screens, because people will use it on the move.
- **Few steps.** In an emergency, a long form costs time.
- **Responsive.** The same site works on phones and computers.

My work covered the web development and the interface design.

---

*This page is a project write-up. The code is not included in this repository.*
