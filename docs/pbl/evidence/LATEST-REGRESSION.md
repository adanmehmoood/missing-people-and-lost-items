# Regression verification for complete project publication

- `npm run build`: passed with the installed Next.js version.
- `npm run typecheck`: passed.
- `npm test`: 23 passed, 0 failed.
- Preview browser suite: 46 passed, 8 skipped, 2 initially failed because the
  navigation assertion still expected the old `Main website` label.
- Updated that assertion to `Dashboard` and included the Research center link.
  Targeted desktop/mobile rerun: 2 passed, 0 failed.
- Combined verified browser scenarios: 48 passed; 8 provider-session scenarios
  remain skipped in this development-only preview. This is not a claim of a
  complete hosted multi-account integration test.
- Refreshed preview screenshots are in `docs/pbl/screenshots`.
- Historical HTML artifacts and earlier JSON evidence retain their original
  content. See `docs/DEPLOYMENT-STATUS.md` for the current hosted status.
