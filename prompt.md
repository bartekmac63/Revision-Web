# Generate a source-audited AS-Level Pure Mathematics question bank

Use this brief when the student selects a topic and its source PDFs. Produce one downloadable, compiled PDF. Perform the audit, selection, solving and typesetting internally. On success return only the PDF. If an input is missing, unreadable or incomplete, identify the affected file and pages so the job can be retried. Never describe an incomplete bank as comprehensive.

## Establish the source set

Use the supplied exam board, qualification, topic selection and actual files. Assign each question sheet and answer document a short source ID. Record the publisher, worksheet title, specification, original question number and PDF page. Distinguish document page numbers from printed page numbers. For a merged file retain both the merged page and original sheet identity when known. Count actual pages rather than assuming 32. Inspect every page visually, including diagrams, graphs, tables, mathematical notation and continuation pages. Match answer documents to the correct sheet. Use schemes for checking answers. Keep original publisher files accessible separately on the topic page.

## Choose questions for each topic

Build an internal inventory linking every genuine method and variation to its source questions. Consider changes in givens, unknowns, representation, reasoning and links to other methods. A change of numbers alone rarely calls for a second example. Preserve multipart context and restrictions. Keep AS and later material identifiable. Use only the selected scope.

- **Section A — Standard methods and variations.** Select at least one clear representative for every method and every variation that changes the reasoning. Let coverage determine the count. Order questions from recognition to standard examination applications.
- **Section B1 — Mid-tier tricky questions.** Select exactly three per topic. Choose questions requiring extra decisions, interpretation or multiple steps within the source scope.
- **Section B2 — Mixed applications.** Select exactly two per topic. Prefer genuine source questions requiring the student to recognise and combine methods. If necessary, construct a mathematically natural question using only audited methods. Clearly label adaptations and newly constructed questions. If the material cannot support a requirement, report the gap before publishing.

Preserve signs, powers, units, domains, coordinates and exact answers. End each question with an accurate reference such as [PMT, Sheet S2, PDF p. 4, Q3(b)]. For adaptations use [Adapted] and cite the underlying source. Use [Newly Constructed] for original combinations. Recreate required diagrams with TikZ or PGFPlots and verify scale where relevant, labels, axis ranges, intercepts and geometry against the source.

## Provide partially worked solutions

Place all solutions after all questions. Repeat each question identifier exactly. Include the setup, relevant formula or identity, first substitution, selected intermediate working and final answer. Leave a meaningful step for the student to complete. Provide more scaffolding in B1 and B2 while preserving a genuine reasoning step. Indicate method and accuracy marks with M1 and A1 where appropriate. Apply units, rounding and exact form consistently. Independently solve each item and compare with its publisher scheme when available.

## Assemble and verify the PDF

1. Use a cover with the lines “AS-Level Pure Mathematics”, “Comprehensive Topic Question Bank”, “Section A: Standard Methods and Variations”, “Section B: Challenging and Mixed Applications” and “Partially Completed Worked Mark Scheme”.
2. Generate the contents with LaTeX's automatic table of contents.
3. In Part I, start each major topic on a new page. Print Sections A, B1 and B2 in order. Use identifiers such as 1.A.1, 1.B1.1 and 1.B2.1.
4. Start Part II on a new page. Organise the mark scheme by the same topics, sections and identifiers.
5. Begin the final Coverage Audit on a new page. Include columns for topic and subtopic, standard method, Section A identifiers, B1 count, B2 count and adapted or new identifiers. Count each distinct question once in per-topic totals. Allow a long audit to continue legibly across pages.
6. Check every method against Section A, the exact B1 and B2 totals, source references, solution numbering and all answers. Compile with pdfLaTeX or XeLaTeX at least twice until references stabilise. Examine the log and rendered pages. Resolve clipped equations, missing diagrams, overlapping labels, broken references and incorrect contents pagination before releasing the single combined PDF.
