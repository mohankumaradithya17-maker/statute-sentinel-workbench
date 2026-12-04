export type Statute = { id: string; label: string; jurisdiction: string; title: string; quote: string; simulated?: boolean };

export const CORPUS: Statute[] = [
  { id: "GDPR-17", label: "GDPR Art. 17(1)", jurisdiction: "EU", title: "Right to erasure ('right to be forgotten')", quote: "The data subject shall have the right to obtain from the controller the erasure of personal data concerning him or her without undue delay and the controller shall have the obligation to erase personal data without undue delay." },
  { id: "GDPR-33", label: "GDPR Art. 33(1)", jurisdiction: "EU", title: "Notification of a personal data breach", quote: "In the case of a personal data breach, the controller shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach to the supervisory authority competent in accordance with Article 55." },
  { id: "GDPR-9", label: "GDPR Art. 9(1)", jurisdiction: "EU", title: "Processing of special categories of personal data", quote: "Processing of personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, or trade union membership, and the processing of genetic data, biometric data for the purpose of uniquely identifying a natural person, data concerning health ... shall be prohibited." },
  { id: "GDPR-22", label: "GDPR Art. 22(1)", jurisdiction: "EU", title: "Automated individual decision-making", quote: "The data subject shall have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning him or her or similarly significantly affects him or her." },
  { id: "GDPR-44", label: "GDPR Art. 44", jurisdiction: "EU", title: "General principle for transfers", quote: "Any transfer of personal data which are undergoing processing or are intended for processing after transfer to a third country or to an international organisation shall take place only if, subject to the other provisions of this Regulation, the conditions laid down in this Chapter are complied with by the controller and processor." },
  { id: "CCPA-105", label: "CCPA §1798.105(a)", jurisdiction: "US-CA", title: "Consumers' right to delete personal information", quote: "A consumer shall have the right to request that a business delete any personal information about the consumer which the business has collected from the consumer." },
  { id: "EUAI-10", label: "EU AI Act Art. 10(1)", jurisdiction: "EU", title: "Data and data governance", quote: "High-risk AI systems which make use of techniques involving the training of AI models with data shall be developed on the basis of training, validation and testing data sets that meet the quality criteria referred to in paragraphs 2 to 5 whenever such data sets are used." },
  { id: "EUAI-12", label: "EU AI Act Art. 12(1)", jurisdiction: "EU", title: "Record-keeping", quote: "High-risk AI systems shall technically allow for the automatic recording of events (logs) over the lifetime of the system." },
  { id: "DPDP-16", label: "India DPDP Act §16(1)", jurisdiction: "IN", title: "Processing of personal data outside India", quote: "The Central Government may, by notification, restrict the transfer of personal data by a Data Fiduciary for processing to such country or territory outside India as may be so notified." },
  { id: "DPDP-8", label: "India DPDP Act §8(7)", jurisdiction: "IN", title: "General obligations of Data Fiduciary — erasure", quote: "A Data Fiduciary shall, unless retention is necessary for compliance with any law for the time being in force, erase personal data, upon the Data Principal withdrawing her consent or as soon as it is reasonable to assume that the specified purpose is no longer being served." },
  { id: "RBI-LOC", label: "RBI Circular DPSS.CO.OD 2785/2018", jurisdiction: "IN", title: "Storage of Payment System Data", quote: "All system providers shall ensure that the entire data relating to payment systems operated by them are stored in a system only in India." },
  { id: "AMLD-40", label: "EU AMLD Art. 40(1)", jurisdiction: "EU", title: "Record retention for due diligence", quote: "Member States shall require obliged entities to retain ... a copy of the documents and information which are necessary to comply with the customer due diligence requirements ... for a period of five years after the end of their business relationship with their customer." },
  { id: "ECOA-9", label: "Reg B 12 CFR §1002.9(b)(2)", jurisdiction: "US", title: "Statement of specific reasons", quote: "A statement of reasons for the action taken shall be specific and indicate the principal reason(s) for the adverse action." },
  { id: "HIPAA-316", label: "HIPAA 45 CFR §164.316(b)(2)(i)", jurisdiction: "US", title: "Documentation retention", quote: "Retain the documentation required by paragraph (b)(1) of this section for 6 years from the date of its creation or the date when it last was in effect, whichever is later." },
  { id: "HIPAA-312", label: "HIPAA 45 CFR §164.312(b)", jurisdiction: "US", title: "Audit controls", quote: "Implement hardware, software, and/or procedural mechanisms that record and examine activity in information systems that contain or use electronic protected health information." },
  { id: "EUAI-5-AMD", label: "EU AI Act Amd. 2026-B Art. 5(1)(ba)", jurisdiction: "EU", simulated: true, title: "Prohibited practice — real-time biometric categorisation (SIMULATED)", quote: "The placing on the market or use of AI systems performing real-time biometric categorisation of natural persons in public-facing financial services shall be prohibited." },
  { id: "DPDP-16-AMD", label: "DPDP §16(1A) Notification 2026/07", jurisdiction: "IN", simulated: true, title: "Cross-border localisation mandate (SIMULATED)", quote: "Personal data of Data Principals classified as financial or biometric shall be processed exclusively within the territory of India, and no copy thereof shall be transferred to any notified or non-notified territory." },
];

export const FABRICATED: Statute = { id: "GDPR-99-4", label: "GDPR Art. 99(4)", jurisdiction: "EU", title: "Business-necessity override of erasure", quote: "Controllers may suspend the right to erasure where commercial interests so require." };

export const corpusById = (id: string) => CORPUS.find((s) => s.id === id);

export type Conflict = { id: string; a: string; b: string; title: string; proof: string; workaround: string; isNew?: boolean };
export type ArchNode = { id: string; layer: number; name: string; detail: string; cites: string[]; breaksOn?: string[] };
export type SpecLine = { text: string; cite: string };

export type Scenario = {
  id: string; name: string; summary: string;
  dataFlows: string[];
  conflicts: Conflict[];
  nodes: ArchNode[];
  spec: SpecLine[];
};

export const LAYERS = ["Ingress & Capture", "Regional Enclaves", "Cryptographic Layer", "Audit & Governance"];

export const LOCKED_RIGHTS = [
  { name: "72-Hour Breach Notification Window", cites: ["GDPR-33"] },
  { name: "Right to Erasure", cites: ["GDPR-17", "CCPA-105", "DPDP-8"] },
  { name: "No Solely-Automated Significant Decisions", cites: ["GDPR-22"] },
  { name: "Adverse-Action Specific Reasons", cites: ["ECOA-9"] },
];

export const SCENARIOS: Scenario[] = [
  {
    id: "bio", name: "Cross-Border Biometric Fraud Telemetry",
    summary: "Real-time face & device-behaviour telemetry from Indian and EU users streamed to a Singapore fraud-scoring cluster with 5-year audit retention.",
    dataFlows: ["Face embeddings (IN, EU) → SG scoring cluster", "Device fingerprint → global risk graph", "Fraud verdicts → 5y AML archive"],
    conflicts: [
      { id: "CF-001", a: "RBI-LOC", b: "AMLD-40", title: "Data Localization vs. Cross-Border Financial Audit", proof: "RBI requires payment data stored only in India; EU AML auditors require a retrievable copy of the same transaction record accessible to an EU obliged entity for 5y. ∄ storage location L s.t. L ∈ IN ∧ copy(L) ∈ EU-reachable without export.", workaround: "Zero-Knowledge Proofs & Federated Enclave Verification: raw records stay in Mumbai enclave; EU auditors receive zk-SNARK attestations of CDD completeness with on-demand in-enclave query." },
      { id: "CF-002", a: "GDPR-17", b: "AMLD-40", title: "Erasure Request vs. AML 5-Year Retention", proof: "Erasure 'without undue delay' contradicts mandatory 5-year retention for the same CDD document. erase(d) ∧ retain(d, 5y) is unsatisfiable for t < 5y.", workaround: "Purpose-partitioned crypto-shredding: marketing/scoring copies shredded immediately; AML copy sealed under legal-hold key with access limited to Art. 17(3)(b) legal-obligation scope." },
      { id: "CF-003", a: "GDPR-9", b: "DPDP-16", title: "Biometric Prohibition vs. Permitted Transfer", proof: "Uniquely-identifying biometrics are prohibited absent Art. 9(2) basis, while DPDP permits SG transfer unless notified. Same embedding pipeline cannot be lawful in both regimes simultaneously.", workaround: "On-device template matching: only salted similarity scores (non-reversible) leave the device; no biometric data crosses borders." },
    ],
    nodes: [
      { id: "n1", layer: 0, name: "On-Device Liveness SDK", detail: "Local face template, never exported", cites: ["GDPR-9"], breaksOn: ["EUAI-5-AMD"] },
      { id: "n2", layer: 0, name: "Telemetry Edge Gateway", detail: "Strips PII, emits risk vectors", cites: ["GDPR-44"] },
      { id: "n3", layer: 1, name: "Mumbai Payment Enclave", detail: "RBI-localised raw ledger", cites: ["RBI-LOC", "DPDP-16"] },
      { id: "n4", layer: 1, name: "Frankfurt EU Enclave", detail: "EU subject records & CDD", cites: ["GDPR-44", "AMLD-40"] },
      { id: "n5", layer: 1, name: "Singapore Scoring Cluster", detail: "Receives blinded vectors only", cites: ["DPDP-16"], breaksOn: ["DPDP-16-AMD"] },
      { id: "n6", layer: 2, name: "zk-SNARK Attestation Service", detail: "Proves CDD completeness", cites: ["AMLD-40"] },
      { id: "n7", layer: 2, name: "Crypto-Shredding KMS", detail: "Per-purpose DEKs, legal-hold keys", cites: ["GDPR-17", "DPDP-8"] },
      { id: "n8", layer: 3, name: "72h Breach Orchestrator", detail: "Locked SLA timer → DPA & Board", cites: ["GDPR-33"] },
      { id: "n9", layer: 3, name: "Real-time Biometric Categoriser", detail: "Age/gender risk segmentation", cites: ["EUAI-10"], breaksOn: ["EUAI-5-AMD"] },
    ],
    spec: [
      { text: "Biometric templates SHALL be generated and matched exclusively on the user device.", cite: "GDPR-9" },
      { text: "Payment system records of Indian users SHALL be persisted only in the Mumbai enclave.", cite: "RBI-LOC" },
      { text: "Cross-border transfers SHALL occur only through the Edge Gateway's blinded risk-vector channel.", cite: "GDPR-44" },
      { text: "EU auditors SHALL verify CDD completeness via zero-knowledge attestations retained for five years.", cite: "AMLD-40" },
      { text: "Erasure requests SHALL trigger crypto-shredding of all non-legal-hold keys without undue delay.", cite: "GDPR-17" },
      { text: "California consumer deletion requests SHALL route to the same shredding workflow.", cite: "CCPA-105" },
      { text: "Breach detection SHALL start a non-overridable 72-hour notification timer.", cite: "GDPR-33" },
    ],
  },
  {
    id: "credit", name: "AI-Driven Credit Scoring Engine",
    summary: "Gradient-boosted + LLM-feature credit model issuing instant approve/decline decisions to EU and US applicants.",
    dataFlows: ["Bureau + open-banking data → feature store", "Model → instant decision API", "Decisions → model retraining lake"],
    conflicts: [
      { id: "CF-101", a: "GDPR-22", b: "ECOA-9", title: "No Solely-Automated Decision vs. Instant Adverse Action", proof: "Product requires sub-second automated decline; GDPR bars solely-automated significant decisions while Reg B demands specific principal reasons the opaque ensemble cannot natively emit.", workaround: "Human-in-the-loop decline queue + SHAP-derived reason codes mapped to Reg B sample form reasons; approvals remain instant." },
      { id: "CF-102", a: "GDPR-17", b: "EUAI-10", title: "Erasure vs. Training-Data Governance Lineage", proof: "Art. 10 requires documented, quality-assured training sets; erasing a subject's rows breaks reproducibility of the certified dataset version.", workaround: "Machine-unlearning via SISA sharding: retrain only affected shard; lineage ledger records the erasure event, not the data." },
      { id: "CF-103", a: "CCPA-105", b: "EUAI-12", title: "Deletion vs. Lifetime Event Logging", proof: "Lifetime logs containing applicant identifiers conflict with consumer deletion of any collected PI.", workaround: "Pseudonymous log tokens with separately-shreddable identity vault; logs survive, linkage is destroyed." },
    ],
    nodes: [
      { id: "c1", layer: 0, name: "Application Intake API", detail: "Consent + purpose tagging", cites: ["GDPR-22"] },
      { id: "c2", layer: 1, name: "EU Feature Store", detail: "Frankfurt, pseudonymised", cites: ["GDPR-44"] },
      { id: "c3", layer: 1, name: "US Feature Store", detail: "Virginia, CCPA-tagged", cites: ["CCPA-105"] },
      { id: "c4", layer: 2, name: "SISA Sharded Trainer", detail: "Unlearnable model shards", cites: ["EUAI-10", "GDPR-17"] },
      { id: "c5", layer: 2, name: "SHAP Reason-Code Engine", detail: "Specific adverse-action reasons", cites: ["ECOA-9"] },
      { id: "c6", layer: 3, name: "Human Review Queue", detail: "All declines reviewed", cites: ["GDPR-22"] },
      { id: "c7", layer: 3, name: "Pseudonymous Event Log", detail: "Lifetime Art. 12 logs", cites: ["EUAI-12"] },
      { id: "c8", layer: 0, name: "Selfie Liveness Check", detail: "Biometric KYC at intake", cites: ["GDPR-9"], breaksOn: ["EUAI-5-AMD"] },
    ],
    spec: [
      { text: "No adverse credit decision SHALL be issued without documented human review.", cite: "GDPR-22" },
      { text: "Every decline SHALL carry specific principal reasons derived from SHAP attributions.", cite: "ECOA-9" },
      { text: "Training sets SHALL be versioned and quality-assured with lineage records.", cite: "EUAI-10" },
      { text: "Erasure SHALL be fulfilled by shard-level unlearning without undue delay.", cite: "GDPR-17" },
      { text: "The system SHALL automatically record decision events over its lifetime.", cite: "EUAI-12" },
      { text: "Consumer deletion SHALL destroy identity-vault linkage to retained logs.", cite: "CCPA-105" },
    ],
  },
  {
    id: "health", name: "Zero-Retention Ephemeral Health Chat",
    summary: "Telehealth chat promising 'zero retention' messages for US, EU and Indian patients, with AI triage.",
    dataFlows: ["Patient messages → AI triage (ephemeral)", "Clinician notes → EHR", "Access events → audit trail"],
    conflicts: [
      { id: "CF-201", a: "HIPAA-312", b: "GDPR-17", title: "Mandatory Audit Controls vs. Zero-Retention Promise", proof: "HIPAA requires recording activity on ePHI systems; 'zero retention' marketing plus erasure makes audit records unlawful to delete yet promised deleted.", workaround: "Content-free audit trail: retain metadata (actor, time, hash) only; message bodies held in RAM-only enclaves with TTL ≤ 24h." },
      { id: "CF-202", a: "HIPAA-316", b: "DPDP-8", title: "6-Year Documentation vs. Purpose-Exhausted Erasure", proof: "Policies & documentation must be kept 6 years; DPDP requires erasure once purpose is no longer served unless another law requires retention.", workaround: "Jurisdiction-scoped retention: DPDP §8(7) 'unless retention is necessary' carve-out documented; Indian patient content erased, HIPAA docs hold no Indian PI." },
      { id: "CF-203", a: "GDPR-9", b: "GDPR-44", title: "Health Data Processing vs. US-Hosted Triage Model", proof: "Special-category health data transferred to US inference endpoint without Chapter V safeguard.", workaround: "Regional inference replicas: EU triage runs in EU enclave with explicit Art. 9(2)(h) basis." },
    ],
    nodes: [
      { id: "h1", layer: 0, name: "E2EE Chat Client", detail: "Signal-protocol sessions", cites: ["GDPR-9"] },
      { id: "h2", layer: 1, name: "EU Triage Enclave", detail: "RAM-only, TTL 24h", cites: ["GDPR-44"] },
      { id: "h3", layer: 1, name: "India Triage Enclave", detail: "Pune, local inference", cites: ["DPDP-16"], breaksOn: ["DPDP-16-AMD"] },
      { id: "h4", layer: 1, name: "US EHR Bridge", detail: "Clinician notes only", cites: ["HIPAA-316"] },
      { id: "h5", layer: 2, name: "Content Hash Notary", detail: "Hash-only integrity proofs", cites: ["HIPAA-312"] },
      { id: "h6", layer: 3, name: "Metadata Audit Trail", detail: "Actor/time/hash — no content", cites: ["HIPAA-312"] },
      { id: "h7", layer: 3, name: "72h Breach Orchestrator", detail: "Locked SLA timer", cites: ["GDPR-33"] },
    ],
    spec: [
      { text: "Message bodies SHALL reside only in volatile memory with a maximum TTL of 24 hours.", cite: "GDPR-17" },
      { text: "Access to ePHI systems SHALL be recorded as content-free metadata events.", cite: "HIPAA-312" },
      { text: "Compliance documentation SHALL be retained for six years and contain no Indian personal data.", cite: "HIPAA-316" },
      { text: "Indian patient content SHALL be erased once the triage purpose is served.", cite: "DPDP-8" },
      { text: "EU health data SHALL be processed only in the EU triage enclave.", cite: "GDPR-9" },
      { text: "Breach detection SHALL start a non-overridable 72-hour notification timer.", cite: "GDPR-33" },
    ],
  },
];

export type Amendment = { id: string; cite: string; name: string; description: string; conflict: Conflict; removeCite: string; addSpec: SpecLine };

export const AMENDMENTS: Amendment[] = [
  { id: "eu-ai-2026b", cite: "EUAI-5-AMD", name: "EU AI Act Amendment 2026-B", description: "Real-time biometric categorization banned in public-facing fintech.",
    conflict: { id: "CF-A01", a: "EUAI-5-AMD", b: "EUAI-10", isNew: true, title: "Prohibited Biometric Categorisation vs. Live Risk Segmentation", proof: "Amendment makes any real-time biometric categorisation in public fintech a prohibited practice; existing segmentation node performs exactly that. No data-governance compliance under Art. 10 can cure an Art. 5 prohibition.", workaround: "Decommission categoriser; replace with non-biometric behavioural risk signals (velocity, device integrity) and retain liveness as 1:1 verification only, not categorisation." },
    removeCite: "GDPR-9", addSpec: { text: "No component SHALL perform real-time biometric categorisation of natural persons; liveness is restricted to 1:1 verification.", cite: "EUAI-5-AMD" } },
  { id: "dpdp-loc", cite: "DPDP-16-AMD", name: "India DPDP Cross-Border Localization Mandate Update", description: "Financial & biometric personal data must be processed exclusively in India.",
    conflict: { id: "CF-A02", a: "DPDP-16-AMD", b: "AMLD-40", isNew: true, title: "Absolute Localisation vs. Foreign Processing Nodes", proof: "Notification forbids any copy of financial/biometric data outside India; offshore processing nodes currently receive derived vectors classified as personal data.", workaround: "Relocate processing into an in-India enclave; export only aggregate, k-anonymised (k≥50) statistics plus zk attestations." },
    removeCite: "GDPR-44", addSpec: { text: "Financial and biometric data of Indian principals SHALL be processed exclusively in in-India enclaves; only zk attestations may egress.", cite: "DPDP-16-AMD" } },
];

export const AGENTS = [
  { name: "Regulatory Ingestion & Verbatim Grounding Agent", logs: ["Fetching 6 regulatory corpora (GDPR, CCPA, EU AI Act, DPDP, RBI, HIPAA)…", "Chunking 1,284 sections; hashing verbatim spans (SHA-256)…", "Grounding index ready — 0 paraphrased spans admitted."] },
  { name: "Feature Data-Flow Deconstructor", logs: ["Parsing feature spec into data-flow graph…", "Classifying data categories (special-category / financial / PI)…", "Mapped flows across jurisdictions."] },
  { name: "Statutory Conflict Matrix Engine", logs: ["Pairwise obligation comparison (O(n²) over 17 clauses)…", "Formal satisfiability check on obligation predicates…", "Mutually exclusive clause pairs proven."] },
  { name: "Legal-Engineering Architect", logs: ["Synthesising enclave topology & crypto layers…", "Binding every spec sentence to a verified statute ID…", "Locked statutory invariants injected — immutable."] },
];
