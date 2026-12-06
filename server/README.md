# Ayurvaani API

Express and TypeScript, with Firestore as the database.

## Set up

1. `npm install`
2. Copy `.env.example` to `.env`.
3. In the Firebase console, create a service-account key (Project settings > Service
   accounts > Generate new private key). Copy its `project_id`, `client_email` and
   `private_key` into `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` and
   `FIREBASE_PRIVATE_KEY`. The private key goes on one line, inside double quotes, with its
   `\n` left as they are. The `.json` file itself is not needed after that.
4. Lock the database once: in the Firebase console open Firestore > Rules, paste the contents
   of `firestore.rules` and publish. Only this server reads and writes the data.
5. Set `JWT_SECRET` to any long random text (32 characters or more). It signs the sign-in
   tokens; the server will not start without it.
6. Optional: fill in `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` to turn on the talk-or-type
   conversation, AI follow-up questions, AI-written summaries and AI doctor matching. Without
   them the step-by-step screens still work.
7. Optional: set `SARVAM_API_KEY` for read-aloud, voice input and translation. Without it the
   app runs in English with no voice. Every call costs credits; spoken screen text is kept in
   `.cache/tts` so each sentence is paid for once.

## Run

- `npm run dev`: start the API on http://localhost:4000/api and restart on changes
- `npm test`: run the tests
- `npm run typecheck`: type-check
- `npm run i18n:sync`: translate the intake questions into every language ahead of time
  (uses translation credits)
- `npm run sarvam:translate -- "Do you have a fever?"`: try the translator by hand

## Folders (`src`)

- `routes` > `controllers` > `services` > `repositories`: a request flows in this order
- `models`: the Firestore collections and the shape of each document (`collections.ts` has
  the overview)
- `schemas`: validation of everything a request sends
- `content/intake`: the question script and its English text
- `services/triage`: the rules that set a visit's priority
- `services/chat`: the talk-or-type conversation and its context budget (`constants/chat.ts`)
- `services/sarvam`: speech and translation
- `services/assignment`: picking a doctor for each new patient
- `middlewares`, `config`, `constants`, `types`, `utils`, `scripts`
