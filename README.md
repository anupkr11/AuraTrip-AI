# AuraTrip AI

[![Browser checks](https://github.com/anupkr11/AuraTrip-AI/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/anupkr11/AuraTrip-AI/actions/workflows/check.yml)
[![API checks](https://github.com/anupkr11/AuraTrip-AI_Backend/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/anupkr11/AuraTrip-AI_Backend/actions/workflows/test.yml)

**[Open the live planner](https://aura-trip-ai.vercel.app/)** · [Backend and API guide](https://github.com/anupkr11/AuraTrip-AI_Backend) · [Run locally](#run-locally) · [Sample expenses](public/pilot.csv)

AuraTrip turns a travel request into a timed itinerary with a budget for the whole group. A separate **Travel operations** workspace lets teams test spending rules against historical expenses and review exceptions.

![AuraTrip AI showing the trip prompt and destination cards](docs/auratrip.jpg)

## Try a trip

Paste this into the [planner](https://aura-trip-ai.vercel.app/) and sign in. Your draft carries over.

> DEL to BOM for 3 days, 2 nights, 2 adults under INR 25000 total including return flights. Vegetarian food, architecture, no nightlife. Arrive 2pm, leave 5pm.

One run of this prompt produced the following estimate for two travellers. Prices vary with each generation.

| Cost | Group estimate |
| --- | ---: |
| Day 1 · Arrival and evening walk | ₹5,800 |
| Day 2 · South Mumbai | ₹7,500 |
| Day 3 · Museum and departure | ₹4,000 |
| Return flights for two | ₹12,000 |
| **Trip total** | **₹29,300** |
| **Over the ₹25,000 budget** | **₹4,300** |

The checkout day carries no room charge. The plan reserves time before the 5 pm departure and shows a daily spending target after airfare and lodging. If a cheaper attempt still exceeds the cap, the planner shows the shortfall.

### What you can change

- **Currency** defaults to INR. Select USD, EUR, GBP, JPY, AUD, CAD, SGD, THB or CHF before planning or on a saved itinerary. The browser remembers your choice. Recognized prices and Markdown downloads use dated ECB reference rates. Unlabelled or unsupported amounts retain their original units.
- **My trips** reopens saved itineraries without another generation. Expand planning details for flight records and hotel search results.
- **Travel preferences** can include arrival and departure times, diet, interests and activities to avoid. Use an airport pair such as `DEL to BOM` for route lookup.

## How a plan is built

```mermaid
flowchart TD
    A[Trip prompt and currency] --> B[Express API]
    B --> C[Flight route lookup]
    B --> D[Hotel search]
    C --> E[Structured itinerary]
    D --> E
    E --> F[Check constraints and calculate group costs]
    F --> G[Stream the plan to React]
    F --> H[Save to MongoDB]
```

The backend runs flight and hotel searches in parallel through LangGraph. Groq drafts the schedule and cost items. Application code validates the draft, converts local estimates and sums the daily amounts. A single retry can repair an incomplete plan or look for a cheaper option. React displays progress over server-sent events.

**Planning limits.** Routes, prices and times are indicative. Confirm fares, opening hours, availability and transfer times before booking. AuraTrip does not purchase tickets or reserve rooms.

## Try the team workflow

Use synthetic records for this pilot. Team spending rules always use whole Indian rupees and are independent of the personal currency selector.

1. Create a workspace under **Travel operations**. Open **Shadow pilot**, load the [sample CSV](public/pilot.csv), review column mappings and run the evaluation.
2. With the default limits, five of six rows are valid. Mumbai exceeds the nightly cap. Delhi exceeds the trip threshold. Jaipur has a missing rate. The report agrees with four of five comparable historical decisions.
3. Under **Policy**, review the text extracted from a searchable PDF or TXT file. Confirm the numeric limits manually. Publish automated mode with a ₹3,000 nightly cap and a ₹25,000 review threshold.
4. Request two nights in Pune at ₹2,800 per night plus ₹12,000 transport. Simulate an overnight delay. The ₹17,600 approval reopens for review at ₹20,400.
5. Assign a second registered user as manager. Review the revised trip from that account and inspect **Activity**. Switch to shadow mode to pause trip changes.

Policy search works with keywords. Optional AI answers and column suggestions require [server configuration](https://github.com/anupkr11/AuraTrip-AI_Backend#configuration). Only the published rules and authorized reviewers determine approvals.

## Run locally

Use Node.js 22.15 or newer and npm. Start the disposable backend in one terminal.

```sh
git clone https://github.com/anupkr11/AuraTrip-AI_Backend.git
cd AuraTrip-AI_Backend
npm ci
npm run pilot
```

In a second terminal, start the React and Vite app.

```sh
git clone https://github.com/anupkr11/AuraTrip-AI.git
cd AuraTrip-AI
npm ci
```

Create `.env.local` in the frontend root with the following line. Without this setting the frontend targets the hosted API.

```dotenv
VITE_API_URL=http://127.0.0.1:5319
```

Run `npm run dev`, open [localhost:3000](http://localhost:3000) and register a test account. The pilot downloads a MongoDB binary on first use, discards data on shutdown and disables live AI, flight and hotel calls. For generated itineraries, follow the [persistent API setup](https://github.com/anupkr11/AuraTrip-AI_Backend#configuration) and point `VITE_API_URL` at that server instead.

## Verification

| Command | Coverage |
| --- | --- |
| `node --test test/money.test.js` | Currency parsing, ranges and unavailable rates |
| `npm run build` | Production bundle |
| `npm run cy:run` | Browser workflows against the running frontend |
| `npx cypress run --config "specPattern=cypress/pilot.cy.js"` | [Full local pilot](cypress/pilot.cy.js) with the disposable API running |

[Browser tests](cypress/e2e) cover sign-in, mobile navigation, saved trips, currency changes and travel operations. [GitHub Actions](.github/workflows/check.yml) runs the currency tests and tests the production build.

## Visual assets

The Positano panorama is an AI-generated illustration. The destination cards use the existing Unsplash photos for [Tokyo](https://images.unsplash.com/photo-1540959733332-eab4deabeeaf), [Paris](https://images.unsplash.com/photo-1502602898657-3e91760cbb34), [Rome](https://images.unsplash.com/photo-1552832230-c0197dd311b5), [Bangkok](https://images.unsplash.com/photo-1508009603885-50cf7c579365) and [Dubai](https://images.unsplash.com/photo-1512453979798-5ea266f8880c). Fraunces and Manrope are served locally via Fontsource.
