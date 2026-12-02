# PACKET · Week 12 · Core Build · Criba

> Written 2026-12-02 before this week's code. Week 12 was done late, after weeks 13 to 16. "From zero" does not describe this build: the core already existed, and I am not presenting it as new. What is new is the full charter, the personas and one page that shows the Method as the engine.

## Problem
An owner of a small accounting firm chooses a junior after an interview and finds out later whether she can review invoices. The junior has no experience to show.

## Exact user
The partner of a 1 to 20 person firm with a vacancy; the finalist delivers.

## Success definition
Before the module closes, /product loads and shows input, rule, output and what is saved, using the same function that grades the real sample; a test proves it.

## Flow
```mermaid
flowchart LR
  A[Her marks] --> B[Fixed rule: private key, public rubric]
  M[Her message] --> V[Labeled simulated check]
  B --> C[Caught / missed / marked by mistake]
  V --> D[Result limited to the task]
  C --> D
  D --> E[Saved only if the owner opened a window]
  N[No delivery] --> X[Says nothing about her]
```
```mermaid
sequenceDiagram
  actor Partner
  actor Finalist
  participant Criba
  Partner->>Criba: opens one-use window
  Finalist->>Criba: taps start, marks, writes message
  Criba->>Criba: fixed rule compares with the private key
  Criba-->>Finalist: result limited to the task
  Partner->>Criba: checks the code
```

## Benchmark
The best existing solution I know is a work-sample platform such as TestGorilla; mine is localized to Mexican invoices and shows no score for the person. I have not tested theirs against mine.

## Long view
If this works, a firm sees one real task before an offer. The rubric stays public. The same shape can extend to other junior office work.

## Scope cut
No new invoice set, no invoicing, no candidate sourcing, no accounts, no AI grading.

## Architecture
Next.js, Tailwind, Vercel, GitHub. Data layer: Vercel Blob instead of Supabase, because it stores no personal accounts.

## Test plan
1. `/product` uses `calificarSeleccion`, the production rule. 2. Empty marks never read as a verdict on the person. 3. All earlier tests still pass. 4. The page loads in production at phone width. 5. Security floor: no new form, no new storage.

## Mockup
No image mockup was made before the code this week. The build log shows a screenshot of the built page.

## Open
Real domain not bought. Blueprint of T8 for week 12 not on file. Key not reviewed by an accountant.
