# AuraTrip AI

**Trip planning and corporate travel review** · [Backend](https://github.com/anupkr11/AuraTrip-AI_Backend/tree/feature/travel-ops) · [Synthetic expenses](public/pilot.csv) · [Pilot test](cypress/pilot.cy.js)

What would happen if a travel team applied a new hotel cap to last month's requests? AuraTrip lets a reviewer run that experiment before enabling approvals. The operations pilot uses synthetic data. The original personal planner remains available in the same app.

## Try the pilot locally

Use Node 22.15+ and check out the feature/travel-ops branch of both repositories. Start the backend first with `npm ci` and `npm run pilot`. This starts an ephemeral MongoDB instance on first use. The API listens on loopback and needs no external credentials.

In this repository, run the following in PowerShell.

```powershell
npm ci
$env:VITE_API_URL = "http://127.0.0.1:5319"
npm run dev
```

Open http://localhost:3000, register a test account and select **Travel operations → Create workspace**.

1. Open **Shadow pilot** and load the sample CSV. Check the mappings and run evaluation. One malformed row is isolated. Delhi exceeds the trip threshold despite meeting the hotel cap. Download the JSON report to inspect individual decisions.
2. Under **Policy**, attach a searchable PDF or TXT file, review the extracted pages and enter the approved limits. Publish automated mode. The default cap is ₹3,000 per night and the review threshold is ₹25,000.
3. Request two nights in Pune at ₹2,800 plus ₹12,000 transport. Simulate an overnight delay to see the approved ₹17,600 trip reopen at ₹20,400.
4. Add a second registered user as a manager. Review the proposal from that account and check **Activity**. Publishing shadow mode pauses trip writes.

## How it works

```mermaid
flowchart LR
  A[CSV] --> B[Review column mapping]
  B --> C[Replay rules]
  C --> D[Agreement and exceptions]
  E[Policy document] --> F[Page search]
  G[Owner confirms limits] --> C
  G --> H[Trip request]
  H --> I{Eligible for auto approval?}
  I -->|Yes| J[Approved]
  I -->|No| K[Independent review]
  J -->|Delay simulation| K
  K --> L[Decision with reason]
```

The browser extracts text from PDFs and sends pages to the workspace when published. Keyword retrieval works offline from AI services. With explicit backend opt-in, Groq can suggest mappings from CSV headers or answer from selected policy excerpts. Confirm decisions against the source. Only numeric rules determine approval eligibility.

The separate personal planner streams flight, hotel, itinerary and synthesis updates over SSE and supports Markdown downloads. Use airport codes like DEL to BOM for route lookup. Provider credentials belong on the backend.

## Verification and limits

- `npm run build` builds the app. `npm run cy:run` runs browser specs against the local Vite server. Use the loopback API URL above for tests.
- For the integrated test with the disposable API running, use `npx cypress run --config "specPattern=cypress/pilot.cy.js"` on a local test environment only.
- This is a simulated deployment. It does not book travel, send notifications or monitor live incidents. Historical agreement measures deterministic policy decisions. Hotel excess represents potential cost reduction, not realized savings.
- The pilot is bounded to 500 trips per organization. Use synthetic records. See the [API runbook](https://github.com/anupkr11/AuraTrip-AI_Backend/blob/feature/travel-ops/README.md) for data boundaries and persistent deployment settings.