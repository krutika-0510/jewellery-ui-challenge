# AURELLE development notes

## Protected baseline

The original competition submission is preserved on the `main` branch.
All development work should happen on the `development` branch until it is reviewed.

## Current foundation

- Existing storefront remains the source of truth for the current visual design.
- Vite provides local development, production builds, and preview scripts.
- Existing HTML, CSS, JavaScript, and assets are intentionally kept in place for this first setup step.
- The Vite build uses relative asset paths for compatibility with GitHub Pages project hosting.

## Planned migration

1. Verify the current storefront still renders and its existing interactions still work.
2. Migrate the storefront into reusable React components in small sections, preserving appearance and behavior.
3. Add automated checks before introducing backend services.
4. Add API, database, customer accounts, order management, and payment integration only after the frontend foundation is stable.

## Local commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

Do not add real customer data, payment credentials, or production secrets to this repository.
