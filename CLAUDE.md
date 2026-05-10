# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**PolarIS** is a conceptual "anti-app" designed to train cognitive independence through paradoxes and cognitive bias exercises. The core philosophy is radical: it's designed to make users NOT need the app, with built-in self-elimination features and anti-engagement patterns.

## Key Architectural Principles

### Anti-Algorithm Design
- NO user profiling or personalization
- NO machine learning or predictive algorithms  
- NO tracking, cookies, or analytics
- Content is either completely random or follows fixed sequential patterns
- Same content delivered to all users on the same day

### Independence-First Architecture
- Progression designed to reduce dependency over time
- Built-in usage limits (5 min sessions, 1 session/day max)
- Forced offline exercises with 3:1 ratio (3 min offline per 1 min in app)
- Auto-graduation and self-elimination features
- Local-first data storage with no backend servers

### Technical Stack (Planned)
- Frontend: Vanilla HTML/CSS/JavaScript (no frameworks)
- Storage: LocalStorage only, fully encrypted
- Distribution: PWA via GitHub Pages
- Offline-first with Service Worker
- P2P communication via WebRTC (optional)
- Target size: <5MB total

## Content Structure

### Core Components
1. **Paradox Trainer**: Fixed 60-day sequence of cognitive paradoxes
2. **Offline Exercises**: Analog activities that must be completed away from device
3. **Manipulation Detector**: Static library of 150 manipulation techniques
4. **Intuition Activator**: Daily exercises for developing natural decision-making
5. **Auto-Elimination System**: Graduation ceremony and self-delete functionality

### Content Delivery
- Day 1-7: Basic cognitive biases
- Day 8-21: Probability paradoxes  
- Day 22-40: Perception paradoxes
- Day 41-60: Meta-paradoxes
- Day 61+: Repetition cycle (signals graduation time)

## Development Philosophy

### Anti-Commercial Principles
- 100% free and open source (MIT License)
- No monetization, ads, or premium features
- No engagement metrics or retention optimization
- Success measured by user graduation rate, not retention

### Success Metrics (Inverted)
- **Goal**: 0% user retention after 6 months
- Track graduation rate and time to independence
- Anti-KPIs: If DAU, session duration, or retention increases, the project is failing

## Current State

This repository contains only the Product Requirements Document (`app.md`) and planning documentation. No actual code implementation exists yet. The project is in the conceptual/planning phase.

## Development Commands

No build, test, or development commands exist yet as the codebase has not been implemented.

## File Structure

```
/polaris/
├── app.md              # Complete PRD and philosophy
├── docs/               # Empty documentation folder
└── CLAUDE.md          # This file
```

## Important Notes

- This is a philosophical anti-engagement project - avoid implementing typical app engagement patterns
- All features should actively discourage prolonged usage
- Privacy and local-first architecture are non-negotiable requirements
- The ultimate goal is user independence from the app itself