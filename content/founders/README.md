# Wording for the Founder's Office site

This folder holds only the words that differ from the marketing site. Everything else is shared.

A file here takes the place of the file with the same name in `content/`. If there is no file here, the marketing words are used.
Start from the shared file and replace only what is different, so facts, dates and numbers stay in one place:

```ts
// content/founders/pages.ts
import * as base from "../pages";
export * from "../pages";

export const hero: typeof base.hero = { ...base.hero, openTo: "..." };
```

- Import the shared file with `../pages`. Import anything else with `@/content/...`, as usual.
- Give each export the same type as the shared one, as above, so `npx tsc --noEmit` can catch mistakes.
- Restart `npm run dev:founders` after adding or deleting a file here.
