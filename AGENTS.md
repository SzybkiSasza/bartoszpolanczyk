# bartoszpolanczyk.com: agent guide

Next.js (App Router, static export), TypeScript, styled-components. Cloudflare Pages builds every PR
and publishes `main`. Check a change with `pnpm lint` and `pnpm build`.

Codacy checks every PR, and one new finding fails it. Fix real findings. For a false alarm, put
`// nosemgrep` on the line above the code, with the reason above that. Do not turn rules off for the
whole repository.

## The sharing page for Snake Creator: `/game-link/snake`

Shared levels of the game open this page. It looks like the game's main menu, and **most of it is
generated from the game's repository** (`SzybkiSasza/snake`).

- **Do not edit these by hand:** `public/game-link/snake-assets/*` and
  `app/game-link/snake/game.json`. To update them, run this in the game's repository, and commit both
  repositories:

  ```bash
  node tools/share-page.mjs build <path to this repository>
  ```

  `sync.json` is the fingerprint of the game version they came from. The game's checks compare it.

- If you restyle the page, compare it with the game's main menu. The steps and the parts that are
  copied by hand are in the game's `.claude/skills/sync-share-page/SKILL.md`.
- **The address must never change or redirect.** QR codes that people already shared point to it. The
  same goes for `public/.well-known/assetlinks.json`, which lets Android open these links in the game.
- Android visitors must never be told about the browser version or the APK.
- Only the browser knows the level (it stays after the `#`) and the device, so nothing on the server
  can depend on them.
- Code that other games can reuse belongs in `app/game-link/utils/`.
