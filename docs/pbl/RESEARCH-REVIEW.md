# FindBack research review 2022 to 2026

This focused literature brief supports the project design. It is not a systematic review or a validated prediction model. Sources were checked through publisher, university or indexed bibliographic records. Findings from other countries inform design choices and are not Pakistan prevalence estimates. No facial identification or person-tracking algorithm is proposed.

| Year | Source | Finding relevant to FindBack | Design response and limitation |
|---|---|---|---|
| 2022 | Cruz, A. M., Marshall, S., Daum, C., Perez, H., Hirdes, J., & Liu, L. *Data silos undermine efforts to characterize, predict, and mitigate dementia-related missing person incidents*. Healthcare Management Forum, 35(6), 333–338. [DOI](https://doi.org/10.1177/08404704221106156), [open article](https://pmc.ncbi.nlm.nih.gov/articles/PMC9615336/). | Fragmented incident records obstruct consistent analysis and coordination. | Use structured case fields and source provenance. This study concerns dementia-related incidents; it does not establish Pakistan-wide missing-person rates. |
| 2023 issue; online 2022 | Lam, J., Kop, N., & Houtman, C. *The Impact of Technological Support on Citizen Searches for Missing Persons*. Justice Evaluation Journal, 6(1), 62–80. [Publisher](https://www.tandfonline.com/doi/abs/10.1080/24751979.2022.2109502). | The study evaluates technological support for citizen search coordination using observed interaction and usability measures. | Separate reporting from coordinated review and evaluate interface usability. It concerns a Dutch prototype, not FindBack users or a measured recovery improvement here. |
| 2024 | Rizvic, A., Krticic, A., Mandzuka, A., Pucic, M., Jasaragic, E., & Blau, S. *Managing large volume data sets in the process of identifying missing persons: Contributions from the International Commission on Missing Persons*. Journal of Forensic Sciences, 69(5), 1690–1698. [DOI](https://doi.org/10.1111/1556-4029.15474), [PubMed](https://pubmed.ncbi.nlm.nih.gov/38308330/). | Coordinating diverse records requires attention to information quality, privacy and stakeholders. | Maintain separate private evidence, guarded access and auditability. ICMP forensic-scale identification differs from a student community reporting application. |
| 2024 | Ichsan, A. H. Z., Denaya, M. E., Langitadiva, N., Handayani, P. W., & Harahap, N. C. *Missing Person Search Information System with User-Centered Design*. ICIMTech, 660–665. [University record](https://scholar.ui.ac.id/en/publications/missing-person-search-information-system-with-user-centered-desig/), [DOI](https://doi.org/10.1109/ICIMTech63123.2024.10780932). | The design used stakeholder input and iterative low/high-fidelity evaluation. | Keep clear role-specific portals, visible complaint choices and usability testing. Its reported evaluation results cannot be attributed to FindBack; our own user study is still needed. |
| 2025 | Reyes, J. R., Congram, D., Sirbu, R. A., & Floridi, L. *Where are they? A review of statistical techniques and data analysis to support the search for missing persons and the new field of data-based disappearance analysis*. Forensic Science International, 376, 112582. [Institutional record](https://atiro.turing.ac.uk/esploro/outputs/journalArticle/Where-are-they-A-review-of/9922519209548), [DOI](https://doi.org/10.1016/j.forsciint.2025.112582). | The review identifies statistical, geographic and machine-learning applications while emphasizing context and data limitations. | Preserve dataset definitions and avoid presenting possible matches as confirmed identity. This supports cautious research planning, not an implemented FindBack AI capability. |
| 2026 | Halford, E., & Gibson, I. *Examining Long-Term Missing (LTM) Persons Cases to Advance the Study of the UK Police Missing Persons Risk Assessment*. Sage Open. [Publisher](https://journals.sagepub.com/doi/10.1177/21582440261491489). | Its UK analysis distinguishes operational risk classification from eventual long-term outcomes. | Use a private initial flag followed by human review and follow-up. Do not deploy its model or treat foreign associations as a Pakistani risk score. |

## Pakistan statistics with explicit scope

The [NCRC and UNICEF State of Children in Pakistan 2025 report](https://ncrc.gov.pk/wp-content/uploads/2026/05/State-of-Children-2025.cdr_.pdf), printed pages 186–187 (PDF pages 190–191 in a one-based viewer), reports ZARRA data for January–December 2025: 837 missing/abducted child cases, comprising 630 missing and 207 abducted cases; 469 children are reported recovered. These figures were checked against the report's table. They are a source-specific child dataset, not all missing adults and children in Pakistan and not FindBack activity. The report was published in 2026; that publication year must not replace the 2025 incident period.

| Incident year | Comparable Pakistan ZARRA figures verified in this package | Treatment |
|---|---|---|
| 2022 | Not established | Leave missing, not zero |
| 2023 | Not established | Leave missing, not zero |
| 2024 | Not established | Leave missing, not zero |
| 2025 | 837 total child cases; 630 missing; 207 abducted; 469 recovered | Attribute specifically to ZARRA through the NCRC report |
| 2026 | Comparable complete-year total not established | Do not infer an annual number or fabricate a trend |

Because four comparable annual values have not been established, a five-year national increase/decrease chart would be unsupported. [research-data.csv](research-data.csv) represents missing values explicitly. The single-year composition chart in the presentation is a category comparison, not a five-year trend. Recovery totals must not be added to missing/abducted categories: recovery is an outcome within the dataset rather than another mutually exclusive incident category.

## Issues carried into requirements

1. Fragmented and incomplete descriptions → required structured fields, references, correction workflow.
2. Sensitive tips and exact whereabouts → restricted evidence and author/team threads.
3. False ownership claims → hidden proof, team review, dual handover confirmation.
4. Misleading resolution labels → separate recovery verification from final closure.
5. Stale information → visible overdue indicators; automated follow-up scheduling still pending.
6. Organization directory mistaken for partnership → agreement-required center activation.
7. Unsupported national statistics or AI claims → source/period/scope labels and no fabricated trend.
8. Usability under stress → visible category cards, simple portal entry and direct category results.

## Source checking method

Search terms included missing-person data management, user-centered information systems, data silos and 2022–2026 search research. Prefer publisher/institutional records over reposted summaries. Record publication and study years separately. Abstract-level review is identified as a limitation; this package does not claim exhaustive full-text appraisal, systematic screening or a formal meta-analysis.
