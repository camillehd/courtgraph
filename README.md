# CourtGraph, Org Chart for NYC Criminal Court System

An interactive network diagram visualizing how the NYC criminal legal system works, built for general audiences.

**Live view:** open `index.html` via a local server (see below).

## What it shows

- Every institution involved in a NYC criminal case, from arresting agencies through post-sentencing supervision
- How cases flow between institutions at each stage
- All five borough District Attorney offices and public defender organizations by name

## Features

- **Click any node** to open a detailed description of that institution in the left panel
- **Click any connection line** to read what happens at that handoff
- **Stage filter pills** (top bar) dim everything outside the selected stage — Arrest & Entry, Arraignment, Pretrial & Bail, Misdemeanor Track, Felony Track
- **Supervised Release** appears as a small dot on the pretrial line — hover to identify it, click to read about it
- **Collapsible legend** in the bottom-right corner

## Stack

- Vanilla HTML / CSS / JavaScript
- [D3.js v7](https://d3js.org/) for SVG rendering
- No build step, no dependencies beyond D3 (loaded via CDN)

## Running locally

```bash
python3 -m http.server 3400
```

Then open [http://localhost:3400](http://localhost:3400) in your browser.

## File structure

```
index.html   — page shell and layout
style.css    — all styles
data.js      — nodes, edges, stage definitions, and descriptions
app.js       — D3 rendering and interactivity
```
