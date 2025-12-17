# UI Architecture Explanation  
## Feedback Detail Viewer

---

## 1. Overview

The Feedback Detail Viewer is a **Next.js (App Router) + TypeScript + Tailwind CSS** application designed to visualize structured AI-processed customer feedback.

The application consumes a **single feedback JSON object** produced by an extraction pipeline and renders:
- Clean feedback text and summary
- Multiple extracted reasons
- Nested entity metadata
- Provenance and review signals
- A custom heatmap visualization

The UI is built to be resilient against **incomplete, nullable, and low-confidence AI outputs**.

---

## 2. Component Architecture

The UI is decomposed into small, focused components to improve clarity, maintainability, and performance.

### Component Hierarchy
page.tsx
└── FeedbackViewer
├── CleanTextSection
├── ReasonsAccordion
├── ReasonHeatmap
└── ProvenanceSection

### Design Rationale

- **Single Responsibility Principle**: Each component handles one logical section.
- **Isolation of complexity**: Deeply nested AI data is handled locally.
- **Maintainability**: UI changes are scoped and predictable.
- **Reusability**: Components like the accordion and heatmap can be reused across views.

---

## 3. Data Handling & Type Safety

All data structures are defined using **TypeScript interfaces** (`lib/types.ts`) that directly mirror the backend schema.

Key decisions:
- Optional fields (`?`) and nullable values (`string | null`) are used extensively.
- No field is assumed to be present.
- All UI rendering uses safe fallbacks.

This ensures the UI handles:
- Missing labels
- Missing confidence scores
- Empty entity arrays
- Partial or noisy AI extraction results

---

## 4. Handling Null Fields & Missing Confidence

The UI never renders raw values without validation.

Examples:
- `one_liner_summary` is conditionally rendered only if present.
- Sentiment defaults to `0` when missing.
- Empty entity arrays render a fallback message instead of a table.

This prevents:
- Broken layouts
- `undefined` or `null` text in the UI
- Runtime rendering errors

---

## 5. Avoiding Unnecessary Re-Renders

Re-renders are minimized by:
- Fetching feedback data once per request
- Passing only required props to each component
- Keeping components stateless wherever possible

`FeedbackViewer` acts as a **pure orchestration layer**, while child components only re-render when their specific data slice changes.

This keeps performance predictable even for large feedback objects.

---

## 6. UX Design for Nested Data

AI feedback data is deeply nested, so UX clarity is prioritized.

Key UX decisions:
- **Accordion for reasons** → avoids overwhelming the user
- **Tables for entities** → structured and scannable
- **Badges for sentiment and confidence** → quick visual cues
- **Heatmap visualization** → pattern recognition across reasons

The goal is to present complex data in a **progressively discoverable** way.

---

## 7. Reason Heatmap Design (No Libraries)

The heatmap is built using **pure Tailwind CSS and layout primitives**, without any charting libraries.

Visual mappings:
- **Reason label** → vertical stacking (Y-axis)
- **Sentiment score** → color scale (red → neutral → green)
- **Reason intent** → icon badge
- **Evidence count** → visual density (vertical padding)
- **Theme** → grouped sections

This approach provides:
- Full layout control
- Zero dependency overhead
- Easy adaptation to schema changes

---

## 8. Mock API Integration

A mock API endpoint (`/api/mock-feedback`) returns a **random feedback sample** from predefined mock JSON files.

Benefits:
- Simulates real backend variability
- Forces the UI to handle all schema edge cases
- Enables realistic loading, error, and retry states

Axios is used for cleaner request handling and future extensibility.

---

## 9. Summary

This architecture emphasizes:
- Robust handling of imperfect AI data
- Clear separation of concerns
- Strong type safety
- Scalable and maintainable UI patterns
- Interview-ready design decisions

The result is a production-style frontend capable of safely visualizing complex AI feedback structures.

---
