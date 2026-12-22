# Modern Legal Tech Workspace & Split-Screen Document Studio

Comprehensive architectural and visual design plan to elevate Legal Advisories into an institutional-grade legal platform inspired by Harvey AI and Linear. This plan introduces a responsive split-screen document viewer alongside chat, interactive statutory citation drawers, an executive legal cockpit, and refined high-density typography.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following directions were confirmed during interactive planning:

- **Aesthetic Direction**: Modern Legal Tech (Harvey and Linear inspired elegance with dark/light dual-mode fidelity, subtle hairline borders, and zero-pill metadata discipline).
- **Core Focus Area**: Chat and Document Workspace (Split-screen viewer and statutory citation cards).
- **Split-Screen Studio**: Integrated side-by-side document preview panel for real-time review, editing, and exporting of drafted contracts and notices alongside the conversation.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms the chat interface into a professional legal workstation. As legal advice is formulated and documents (contracts, notices, affidavits) are drafted, users can open them side-by-side in a dedicated legal document canvas without losing conversational context.
- **Target Audience / Persona**: Legal practitioners, advocates, corporate counsel, business owners, and individuals handling complex Indian legal documentation (BNS, BNSS, Contract Act, NI Act, CPC).
- **Key Value**: Eliminates the clumsy back-and-forth of scrolling through message threads to find drafts. Delivers side-by-side drafting, granular statutory citation inspector cards, and one-click PDF/DOCX exports.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Matter Inception & Cockpit**: 
   - Entering the assistant presents an executive legal cockpit with high-frequency workflows: *Contract Review & Audit*, *Draft Legal Notice*, *BNS/BNSS Statutory Lookup*, and *Recovery Demand*.
   - Selecting a workflow automatically pre-fills matter context and configures drafting parameters.

2. **Conversational Advisory & Real-Time Drafting**:
   - The user asks a question or requests a draft. The assistant responds with direct legal strategy, cited statutory sections, and the complete drafted instrument.
   - When a draft is detected (e.g. Legal Notice, Rent Agreement, Affidavit), an actionable **"Open in Document Studio"** button appears in the message card header.

3. **Split-Screen Studio Mode**:
   - Clicking "Open in Document Studio" smoothly expands a right-side legal canvas ($50\%$ desktop width or resizable split), transforming the layout from single-column chat to a two-pane workbench.
   - The document renders on a clean legal parchment canvas with professional formatting, clause numbering, and quick-action toolbars (Export to PDF, Export to Word, Copy Clean Text, Fullscreen Expand, and Close).

4. **Interactive Statutory Citation Drawer**:
   - Citations cited in the advice (e.g., *Section 138 NI Act*, *Section 318 BNS*, *Order 37 CPC*) render as interactive cards.
   - Clicking a citation card opens an inline preview drawer displaying the official statute text, limitation period, and recent High Court/Supreme Court precedent benchmarks.

### Visual Identity & Theme

- **Aesthetic Direction**: *Modern Legal Tech* — authoritative, restrained, high-density, and precise.
- **Color Palette & Atmosphere**:
  - *Dark Mode*: Deep carbon field (`#090A0C`), structural surfaces (`#121418`), hairline borders (`#1F232B`), muted slate text (`#94A3B8`), and crisp white headings (`#F8FAFC`).
  - *Light Mode*: Warm ivory background (`#FAFAF8`), structural surfaces (`#FFFFFF`), hairline borders (`#E5E7EB`), slate prose (`#334155`), and deep charcoal headings (`#0F172A`).
  - *Accent & Interactive*: Deep royal cobalt (`#2563EB` / `#1D4ED8`) for primary actions; subtle neutral tints for interactive segmented controls.
- **Zero-Pill & Metadata Discipline**:
  - Prohibit colorful candy pills on timestamps, message counts, and role labels.
  - Render metadata as clean unboxed text separated by subtle mid-dots (`·`) and hairline slashes.
- **Typographic Hierarchy**:
  - Headings: Editorial serif accents (`font-serif`, Georgia / Playfair Display) for document titles and matter headers.
  - Body & Workspace: High-density, geometric neo-grotesque (`Plus Jakarta Sans` / `Outfit`) with balanced line height ($1.6$).
  - Citations & Figures: Strict tabular numerals and monospaced codes (`font-mono tabular-nums`).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Responsive Split-Screen vs. Overlay Modal**
  - *Chosen Approach*: Responsive side-by-side split screen on desktop ($\ge 1024\text{px}$) that gracefully shifts to a bottom-sheet / full-canvas modal on mobile viewports.
  - *Why*: Lawyers and professionals review draft terms while simultaneously asking questions or requesting clause modifications. A modal blocks the chat history and stops fluid iteration.
  - *Alternatives Considered*: Floating popovers (too cramped) or standard modals (breaks conversational flow).

- **Decision 2: In-Chat Draft Detection & Seamless Studio Binding**
  - *Chosen Approach*: Automatically parse generated legal documents from markdown headings and provide an immediate "Open in Studio" trigger, while also keeping full markdown view in the message stream.
  - *Why*: Gives users the choice between quick inline skimming and deep document editing/exporting without interrupting normal reading.

- **Decision 3: Zero-Pill High-Density Citations**
  - *Chosen Approach*: Replace generic badges with formal Legal Citation Cards featuring Act title, Section number, legal remedy category, and quick source verification.
  - *Why*: Elevates the app from a casual chatbot to a serious legal research and drafting environment.

---

## 4. Technical Architecture & System Layout

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                 TOP NAVIGATION BAR                                     │
│  [Matter / Workspace Selector]        [Bilingual Status]        [Export]  [Incognito]  │
├──────────────────────────────────────────┬─────────────────────────────────────────────┤
│         LEFT PANE: ADVISORY CHAT         │       RIGHT PANE: DOCUMENT STUDIO (SPLIT)   │
│                                          │                                             │
│  ┌────────────────────────────────────┐  │  ┌────────────────────────────────────────┐ │
│  │ User Prompt                        │  │  │ Document Header & Toolbar              │ │
│  │ "Draft Legal Notice for Rent"      │  │  │ [Title]  [Word Count]  [PDF]  [DOCX] [x]│ │
│  └────────────────────────────────────┘  │  ├────────────────────────────────────────┤ │
│  ┌────────────────────────────────────┐  │  │                                        │ │
│  │ Legal Advisories Counsel           │  │  │       LEGAL INSTRUMENT CANVAS          │ │
│  │ - Procedural strategy & rights     │  │  │                                        │ │
│  │ - Applicable laws (BNS / TPA)      │  │  │  # LEGAL NOTICE FOR NON-PAYMENT...     │ │
│  │                                    │  │  │                                        │ │
│  │ [Interactive Citation Cards]       │  │  │  To: [Tenant Name]                     │ │
│  │ ┌────────────────────────────────┐ │  │  │  Address: [Property Address]           │ │
│  │ │ Section 106, TPA 1882     [↗]  │ │  │  │                                        │ │
│  │ └────────────────────────────────┘ │  │  │  Under instructions from my client... │ │
│  │                                    │  │  │                                        │ │
│  │ [Open in Document Studio Button]   │  │  │  [Editable & Copyable Full Text]       │ │
│  └────────────────────────────────────┘  │  └────────────────────────────────────────┘ │
├──────────────────────────────────────────┴─────────────────────────────────────────────┤
│  PROMPT COMPOSER: Multi-line Input · Document Attachment · Voice Stream · Fast Models  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### Component Structure & State Mapping

1. **`SplitStudioLayout` State**:
   - `isStudioOpen: boolean`: Controls side-by-side split view.
   - `activeDocument: { title: string, content: string, type: string } | null`: Synchronized document loaded in the right canvas.
   - `isFullscreen: boolean`: Allows maximizing the document editor for focused drafting.

2. **`CitationInspector` Drawer**:
   - `activeCitation: { act: string, section: string, summary: string } | null`: Triggers a quiet, slide-in legal annotation card with statutory text.

3. **`ExecutiveCockpit` Empty State**:
   - Displays clean matter cards, quick starter queries, and legal utility actions when a conversation thread starts.

---

## 5. Phased Implementation Roadmap

1. **Phase 1: Design Tokens & Workspace Shell**
   - Update typography pairings (`font-serif` accents, clean sans body, tabular numbers).
   - Apply hairline borders and zero-pill discipline across chat bubbles and metadata.

2. **Phase 2: Split-Screen Document Studio**
   - Build `DocumentStudioPanel` component with legal paper styling, clause numbering, export actions (PDF, DOCX, Markdown, Print), and fullscreen toggle.
   - Connect message draft detection to seamlessly open generated documents into the studio pane.

3. **Phase 3: Interactive Statutory Citation Cards**
   - Implement structured citation badges with detailed statutory preview drawer (Section description, limitation time, and applicable court).

4. **Phase 4: Executive Cockpit & Verification**
   - Polish zero-state with high-value workflow cards.
   - Test responsive layout across desktop, tablet, and mobile, followed by full compilation and lint verification.
