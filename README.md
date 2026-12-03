# The New Jerusalem: Dec 6th Midnight Party Celebration

The invitation site. A guest accepts with KingsChat. The site hands the sign-in to the
**Midnight Party service** in NMT-API (`routes/midnight_party.js`, documented in NMT-API's
`MIDNIGHTPARTY_API.md`), as the LoveWorld Expo site does with its service. The service then:

1. saves the guest in the `midnightparty` database (table `guests`), and
2. once the guest has given the name for their pass (title, first and last name, as the LoveWorld
   Expo asks for them), issues their pass on KingsPass, linked to their KingsChat account.

Guests get no KingsChat message. (The service can send one when the pass is issued, if its
`MIDNIGHTPARTY_KC_MESSAGES` is set to `on`.)

The site never connects to the database, KingsPass or KingsChat's APIs itself. It only calls the
service, from its own server.

The design follows the branding deck (*The New Jerusalem, Branding Concept Deck*): gold, white
rounded cards, Cormorant Garamond titles, spaced capitals, and the deck's night renders
(in `public/images`).

## Run it

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

## Settings (`.env.local`)

| Setting | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The site's address. |
| `NEXT_PUBLIC_KINGSCHAT_CLIENT_ID` | The KingsChat client guests sign in with (`9b8f955e-…`). It must be the same client the service's `MIDNIGHTPARTY_KC_CLIENT_ID` names. |
| `MIDNIGHTPARTY_API_URL` | The service, up to `/midnightparty`: `https://nmt.loveworldapis.com/api/midnightparty`. |
| `MIDNIGHTPARTY_API_KEY` | Sent as `x-api-key`: the same value as the service's `MIDNIGHTPARTY_API_KEY`. |

### The service's settings

The service runs in NMT-API, on the database server itself (102.219.189.166, where
`nmt.loveworldapis.com` runs). So it reaches the database directly, with no tunnel. Its settings
go in NMT-API's `.env` on that server: the database (as its own `midnightparty` user), the
KingsChat api-key, the KingsPass event token and ticket, the shared app key and the site's address.
`.env.nmt-api` here (git-ignored) holds those lines, ready to add. `MIDNIGHTPARTY_SITE_URL` is
the one left to fill in.

### KingsChat client

Set the redirect URL of KingsChat client `9b8f955e-bdf8-4e8c-aa65-c99a93a5dc5a` to
`<NEXT_PUBLIC_SITE_URL>/auth/kingschat/callback`. KingsChat always sends guests back to the
registered address, so a sign-in started on another address still returns there.

## How sign-in works

- **Accept with KingsChat** opens `https://accounts.kingschat.online/log-in?clientId=…`.
- KingsChat POSTs a one-time code to `/auth/kingschat/callback`
  (`src/app/auth/kingschat/callback/route.ts`). The site posts the code to the service
  (`POST /midnightparty/auth/kingschat`).
- The service does the rest:
  - swaps the code with KingsChat and reads the profile;
  - saves the guest, matched by KingsChat's `profile.id`;
  - answers with an access token (30 days).
- The site keeps the token in an HttpOnly cookie (`mp_token`) and sends the guest to `/pass`, with
  nothing in the address. No token reaches page scripts.
- A new guest gives the name for their pass on `/pass` first: a title from the Expo's list
  (`src/lib/titles.ts`), and their first and last name, started from KingsChat's. The form posts to
  `POST /api/details`, which calls `PATCH /midnightparty/me`. The name can't be changed once the
  pass is issued.
- Then the service issues the pass on KingsPass (`attendeewithkcuserid`), in the background. It
  holds the guest's row while it does this, so a pass is issued at most once. A guest who has
  given their name gets it straight after signing in.
- `/pass` shows the pass (`GET /midnightparty/me`). While the pass isn't out yet, the page asks
  `POST /api/pass`, which calls `POST /midnightparty/pass`. That waits for an issue already under
  way, or tries again after a refusal. If KingsPass refused, the page offers **Try again**.

What happens when something goes wrong:
- **An expired or bad token:** the guest is asked to sign in again.
- **The service can't be reached:** the guest sees "can't be accepted just now" (when signing in)
  or "couldn't load your pass" (when opening it).

## Testing

NMT-API has the service's tests: `node --test test/midnight_party.test.js`. They need a local
Postgres, and stand-ins play KingsChat and KingsPass.

For the whole flow, run the service's routes on their own locally, against a local database and
the same stand-ins. Then start the site with `MIDNIGHTPARTY_API_URL` pointing at them and open
`/auth/kingschat/callback?code=<a stand-in code>`.

## Where things are

- `src/lib/event.ts`: the event's name, date, the venue zones and their scriptures, and the twelve foundations
- `src/lib/server/`: the service client (`api.ts`), guests (`guests.ts`), the session cookie (`session.ts`), reading KingsChat's code (`kingschat.ts`)
- `src/app/page.tsx`: the invitation
- `src/app/pass/page.tsx`: the guest's pass
# midnightparty
