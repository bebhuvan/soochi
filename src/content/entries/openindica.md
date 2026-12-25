---
name: OpenIndica
url: https://indica.akshara.ink/
blurb: Parliament debates, bills, committee reports and questions, plus old gazetteers and censuses, as searchable text linked to the original scans
kind: archive
orgType: individual
topics: [governance, transparency, demography, culture]
geography: [india]
licensing: open
license: CC0 1.0 (transcriptions and metadata)
access: free
languages: [English, Hindi]
alternateNames: [Open Public Record of India]
people:
  - name: Bhuvan
    role: Maker
    url: https://bebhuvan.com
links:
  - label: About and method
    url: https://indica.akshara.ink/about/
  - label: Parliament dataset
    url: https://huggingface.co/datasets/bebhuvan/sansad-debates
  - label: Historical volumes dataset
    url: https://huggingface.co/datasets/bebhuvan/openindica
retrieval:
  bulkDownload: true
  formats: [JSON, Parquet, EPUB, CSV]
coverage:
  from: 1854
  to: 2026
related: [akshara, sansad, parliamentwatch]
added: 2026-12-25
status: live
verifiedAt: 2026-12-25
---

OpenIndica turns scanned Indian public records into text you can read and search in English and Hindi. It holds about 88.1 lakh pages in two parts:

- **Sansad (1854–2026)**: pre-independence legislative councils, the Constituent Assembly, Lok Sabha and Rajya Sabha debates, bills, committee reports and Question Hour records.
- **Historical archives (1880–1965)**: 911 volumes, including the Imperial Gazetteer, provincial district gazetteers, censuses, early Gazettes of India and commission reports.

The pages were transcribed by a vision language model, so a blurred digit or an unfamiliar name can be wrong. The site calls itself a discovery and reading layer, not an authenticated legal text. Check exact figures and quotations against the official Parliament PDF or Internet Archive scan linked on each page.

The CC0 dedication covers the transcriptions and metadata, not the underlying official records. Bulk files are on Hugging Face; the dataset cards say what has been uploaded so far.
