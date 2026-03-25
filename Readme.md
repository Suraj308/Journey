# Who Pressed Continue?

> *"You don’t remember starting this… but the game remembers you."*

---

## The Experience

This is not a game you play.
This is a game that **observes you**.

**Who Pressed Continue?** is a psychological, hand-drawn, narrative-driven web experience where:

* There are **no buttons**
* There is **no interface**
* There is only a **world… and your choices hidden inside it**

Every scene is a sketch.
Every interaction is **discovered, not given**.

---

## How It Works

You wake up in a room.

A door exists.
A watch ticks.
Something feels wrong.

You don’t get instructions.

Instead:

* You **look**
* You **hesitate**
* You **click what feels right**

And the game… responds.

---

## Core Concept

This project is built around one idea:

> *“What if choices weren’t shown… but felt?”*

* Choices are **embedded inside the environment**
* Interaction happens through **invisible regions**
* The player must **interpret the scene**, not follow UI

---

## Engine Design

Under the surface, the experience is powered by a **data-driven scene engine**:

*  Scenes loaded dynamically from structured JSON
*  Smooth fade transitions between states
*  Layered audio system:

  * Background music (BGM)
  * Sound effects (SFX)
  * Voice monologue
*  Player behavior tracking via localStorage
*  Branching narrative paths based on decisions

---

## Visual Philosophy

* Hand-drawn sketches instead of 3D realism
* Darkness used as a narrative tool
* Minimal UI to maximize immersion
* Text appears like **thoughts, not dialogue**

---

## Audio Design

Sound in this experience is not decorative — it is psychological.

* Background ambience shapes the emotional tone
* Subtle sound effects (like doors, movement, silence) guide attention
* Voice and monologue create an internal narrative presence

To support this, the project uses a mix of:

* custom implementation for audio layering and control
* selectively sourced **royalty-free sound assets** for effects and ambience

All external audio used is from publicly available sources intended for free use.


## Psychological Layer

The game silently records your choices:

* Do you **approach chaos** or avoid it?
* Do you **observe** or act quickly?
* Do you **trust the environment**… or doubt it?

Your path is not just progress.
It is a **profile**.

---

## Project Structure

```
/Data        → Scene flow (JSON)
/assets      → Images, audio (not included here)
/engine      → Core game logic
index.html   → Entry point
style.css    → Visual system
script.js    → Scene engine
```

---

## Note

Due to size constraints, visual and audio assets are not included in this repository.

This repository focuses on:

* Core engine logic
* Interaction system
* Narrative structure

---

## Current Status

* Episode 1: **The Locked Room** → Completed (structure)
* Episode 2: **The Maze of Minds** → In progress
* Episode 3: **The Shattered Mind** → Planned

---

## Vision

This is more than a single game.

This is a **reusable storytelling engine** where:

* Any story can be plugged in
* Any world can be drawn
* Any mind can be explored

---

## Final Thought

> *You didn’t press continue.*
> *…or did you?*

---

## Author

Suraj Kaushik
Architect of systems.
Observer of decisions.
Builder of unseen choices.
