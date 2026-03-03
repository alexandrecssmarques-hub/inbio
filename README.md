# Arabidopsis Biggest Mutants Ranker

A lightweight web app that ranks 10 large-growth *Arabidopsis thaliana* mutant backgrounds using standard Arabidopsis AGI gene codes and links to TAIR (`arabidopsis.org`).

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Notes

- The ranking is a literature-guided, normalized estimate (not a strict quantitative meta-analysis).
- Every record includes a standard AGI locus code.
- TAIR links resolve to the corresponding locus pages on arabidopsis.org.
