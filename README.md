# New Year 2027 Experience

Two pages in one Next.js app:
- `/wish?to=FriendName&from=Hammad` — personal greeting.
- `/create` — create a personalized greeting link and share it via WhatsApp.

## Run locally

1. Install Node.js (Node 20.9+ recommended; Node 26 should work).
2. Open PowerShell in this folder.
3. Run:

```powershell
npm install
npm run dev
```

4. Open http://localhost:3000

## First checks / planned polish

This is the first visual prototype. Review both pages on desktop and mobile before deployment. The current sound control plays a subtle synthesized ambient tone (no external music file yet). Replace or refine it only with music you have permission to use.

## Personal greeting links

Example:
`https://YOUR-DOMAIN/wish?to=FriendName&from=Hammad`

The generator creates links with URL-encoded names and message text. For multiple friends, create a separate link for each recipient.
