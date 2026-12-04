# Statute Sentinel Workbench

Build a sleek, enterprise-grade web application called "LexForge AI" — a Multi-Agent Legal-Engineering Workbench that analyzes proposed product features against global regulatory frameworks, detects direct statutory conflicts, and drafts compliant system architectures.

### Visual & Design Aesthetic
- Theme: High-contrast dark mode ("Obsidian Legal-Tech"), utilizing deep slate backgrounds (#0B0F19), crisp 1px borders (#1E293B), subtle glassmorphic cards, monospace fonts (JetBrains Mono) for statutory citations and architecture specs, and Inter for UI text.
- Color accents: Emerald green for verified verbatim citations, Crimson/Amber for detected legal conflicts, and Electric Indigo for technical workarounds.
- Persistent Top Banner: Include an explicit, non-dismissible disclaimer banner at the top of the workspace: "COMPLIANCE-ENGINEERING DRAFT ONLY — NOT FORMAL LEGAL COUNSEL. Mandatory statutory rights are locked against modification."

### Layout & Core Interactive Workflow
Create a 3-pane interactive workspace plus a top control bar:

1. **Top Control Bar & Mid-Run Amendment Simulator:**
   - Preset Product Feature selector dropdown with 3 realistic scenarios (e.g., "Cross-Border Biometric Fraud Telemetry", "AI-Driven Credit Scoring Engine", "Zero-Retention Ephemeral Health Chat").
   - "Run Multi-Agent Analysis" primary CTA button that triggers an animated, step-by-step live agent execution pipeline.
   - **"Inject Regulatory Amendment (Mid-Run)" button:** Clicking this opens a modal or drawer allowing the user to inject a simulated amendment (e.g., *"EU AI Act Amendment 2026-B: Real-time biometric categorization banned in public-facing fintech"* or *"India DPDP Cross-Border Localization Mandate Update"*). When injected, show a live re-evaluation animation that dynamically flags newly broken architecture nodes, updates the Conflict Matrix, and highlights diffs in the policy specification.

2. **Left Pane — Multi-Agent Orchestration & Verified Corpus Explorer:**
   - Live Agent Pipeline visualizer showing 4 distinct agents with status badges, execution logs, and handoff states:
     1. *Regulatory Ingestion & Verbatim Grounding Agent*
     2. *Feature Data-Flow Deconstructor*
     3. *Statutory Conflict Matrix Engine*
     4. *Legal-Engineering Architect*
   - **Corpus Citation Verifier:** A searchable list of retrieved statute sections (GDPR Art. 17, GDPR Art. 33, CCPA §1798.105, EU AI Act Art. 10, India DPDP Act §16). Every claim in the app links to an exact verbatim quote from this corpus. Include a "Test Citation Guardrail" toggle that demonstrates automatic hard-failure/rejection if a fabricated citation is detected.

3. **Center Pane — Formal Conflict Matrix & Technical Workarounds:**
   - Interactive **Conflict Matrix Table** proving mutual exclusivity between overlapping laws:
     - Columns: Conflict ID, Clause A (Verbatim Statute + Quote), Clause B (Verbatim Statute + Quote), Proof of Conflict (Logical/Technical Contradiction), and Legally Defensible Technical Workaround.
     - Pre-populate with rich, realistic conflicts (e.g., *Data Localization Mandate vs. Cross-Border Financial Audit Mandate* solved via *Zero-Knowledge Proofs & Federated Enclave Verification*).
   - **Mandatory Statutory Rights Lock Panel:** A dedicated security/compliance badge section showing locked, non-negotiable statutory invariants (e.g., *72-Hour Breach Notification Window [GDPR Art. 33]*, *Right to Erasure [GDPR Art. 17 / CCPA §1798.105]*) with a visual lock icon proving the system cannot modify or omit them for business convenience.

4. **Right Pane — Compliant Architecture & Policy Specification Output:**
   - Tabbed view with:
     - **System Architecture Blueprint:** Visual node-based or structured ASCII/Mermaid-style component diagram showing regional data enclaves, cryptographic blinding layers, and audit gateways, annotated with verbatim statute IDs.
     - **Policy & Engineering Spec (Markdown/JSON):** Downloadable specification document where every sentence has an inline clickable `[VERIFIED: STATUTE_ID]` pill badge that highlights the exact verbatim clause in the Left Pane when clicked.

### Constraints
- Ensure all interactions work seamlessly client-side with rich, realistic legal-engineering mock data so the entire workflow can be demonstrated live during a hackathon pitch without external API latency.
- Do not allow any UI control to disable or bypass the Mandatory Statutory Rights Lock or the Legal Counsel Disclaimer.
-

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://statute-sentinel-workbench.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b5f62452-5af7-5395-a7b8-213342534998).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
