# Shop

- The code uses ES modules, and the tests run with `node --test`.
- `request` in `src/api.js` retries a failed call three times.
- Never import `node:http` in `src/`.
- Never call `fetch` directly in `src/`: go through `request`, which carries the timeout.
- A refund gives the customer everything they paid.
- Never send a real payment without the owner's approval.
- Keep the checkout on one page: the payment provider audits that page every year, and a second page means a second audit.
- The words of the shop are in `docs/glossary.md`.
