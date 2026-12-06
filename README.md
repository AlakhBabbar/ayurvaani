# Ayurvaani

A hospital OPD intake app. A patient answers intake questions in their own language, either
step by step or by talking and typing to an AI assistant. The doctor gets a queue of patients,
each with an English case sheet.

The repository holds two independent apps. Both must be running for the app to work.

| Folder   | What it is                                   | Stack                              | Local URL             |
| -------- | -------------------------------------------- | ---------------------------------- | --------------------- |
| `server` | Backend REST API                             | Node.js, Express, TypeScript       | http://localhost:4000 |
| `client` | Frontend web app (patient and doctor screens) | React, Vite, TypeScript, Tailwind | http://localhost:5173 |

External services the backend uses: **Firebase Firestore** (database), **Sarvam AI** (speech to
text, text to speech, translation) and **Groq** (the LLM behind the assistant).

---

## Prerequisites

1. **Node.js 20.19 or newer** (npm is included). Download the LTS installer from
   https://nodejs.org and install it with the default options.
2. **Git** (optional, only for cloning): https://git-scm.com/downloads. Without Git you can
   download the repository as a ZIP instead.
3. **Google Chrome.** Voice input uses the browser's microphone and is tested on Chrome.
4. The **environment variables** for the backend (the contents of the `.env` file), from the
   project owner. They are secrets, so they are not in the repository. They include the
   Firebase service account credentials; no separate key file is needed.

Check the Node.js install by opening a terminal (Windows: **Command Prompt**; macOS:
**Terminal**) and running:

```
node -v
npm -v
```

`node -v` must print `v20.19.0` or higher. If the command is not found, restart the terminal
(or the computer) so the new install is on your `PATH`.

> On Windows, use Command Prompt rather than PowerShell. PowerShell's default execution policy
> can block `npm` with "running scripts is disabled on this system".

---

## 1. Get the code

With Git:

```
git clone https://github.com/AlakhBabbar/ayurvaani.git
cd ayurvaani
```

Without Git: open https://github.com/AlakhBabbar/ayurvaani, click **Code > Download ZIP**,
extract it, and open a terminal in the extracted `ayurvaani-main` folder.

Either way, you should now be in a folder that contains `client` and `server`. This guide
calls it the **project root**.

## 2. Set up the backend (`server`)

### 2.1 Install dependencies

From the project root:

```
cd server
npm install
```

This installs the packages listed in `server/package.json` into `server/node_modules`. Lines
starting with `npm warn` are harmless.

### 2.2 Create the `.env` file

The backend reads its configuration from environment variables in a file named `.env` in the
`server` folder. A template with every variable name is provided as `.env.example`. Copy it:

Windows (Command Prompt):

```
copy .env.example .env
```

macOS / Linux:

```
cp .env.example .env
```

Open `server/.env` in any text editor (`notepad .env` on Windows, `open -e .env` on macOS) and
fill in the values you were given. The variables are:

| Variable                        | Required | Purpose                                                                 |
| ------------------------------- | -------- | ----------------------------------------------------------------------- |
| `PORT`                          | no       | Port the API listens on. Default `4000`. Leave as is.                   |
| `CLIENT_ORIGIN`                 | no       | Frontend origin allowed by CORS. Default `http://localhost:5173`.       |
| `FIREBASE_PROJECT_ID`           | yes      | Firebase project id (`project_id` of the service account key).          |
| `FIREBASE_CLIENT_EMAIL`         | yes      | Service account email (`client_email` of the key).                      |
| `FIREBASE_PRIVATE_KEY`          | yes      | Service account private key (`private_key` of the key). See the notes.  |
| `LLM_BASE_URL`                  | yes\*    | Base URL of the LLM API (Groq: `https://api.groq.com/openai/v1`).       |
| `LLM_API_KEY`                   | yes\*    | API key for the LLM.                                                    |
| `LLM_MODEL`                     | yes\*    | Model id, e.g. `qwen/qwen3.8-27b`.                                      |
| `SARVAM_API_KEY`                | yes\*    | Sarvam AI API key: speech to text, text to speech, translation.         |
| `JWT_SECRET`                    | yes      | Secret used to sign login tokens. Any random string, 32+ characters.    |

\* The server starts without these, but with reduced features. Without the `LLM_*` variables
the "Talk or type" assistant, AI summaries and AI doctor matching are off. Without
`SARVAM_API_KEY` there is no voice and no translation (the app runs in English only).

Notes:

- No quotes and no spaces around `=`. Example: `PORT=4000`. The one exception is
  `FIREBASE_PRIVATE_KEY`.
- `FIREBASE_PRIVATE_KEY` is long. It must stay on **one line**, inside **double quotes**, with
  its `\n` sequences left exactly as they are:

  ```
  FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"
  ```

  If you were sent a complete `.env` file, use it as is and do not retype this value.
- The file must be named exactly `.env`. On Windows, make sure the editor did not save it as
  `.env.txt`.
- Never commit `.env`. It is already listed in `.gitignore`.

### 2.3 Start the backend

Still inside `server`:

```
npm run dev
```

Expected output:

```
API ready on http://localhost:4000/api
```

Keep this terminal open: the process must stay running. To confirm the API is up, open
http://localhost:4000/api/health in a browser. It should return JSON like
`{"ok":true,"aiEnabled":true,"speechEnabled":true}`. `aiEnabled` and `speechEnabled` tell you
whether the LLM and Sarvam keys were picked up.

## 3. Set up the frontend (`client`)

Open a **second terminal** (the backend keeps running in the first) and go to the project
root, then:

```
cd client
npm install
npm run dev
```

Expected output includes:

```
Local:   http://localhost:5173/
```

The frontend needs no `.env` file. In development, Vite proxies every request to `/api` to the
backend on port 4000 (see `client/vite.config.ts`), so the backend must be running.

## 4. Open the app

Use Chrome.

### Patient flow: http://localhost:5173

1. Choose a language, enter a name, and accept the consent screen.
2. Choose how to answer:
   - **Step by step**: one question per screen.
   - **Talk or type**: describe the problem in free text or by voice; the assistant fills in
     the intake questions and asks only for what is missing. For voice, click the microphone
     button, speak, and click it again to stop. Chrome will ask for microphone permission the
     first time: click **Allow**.
3. Review the answers and submit. A queue token is shown.

### Doctor flow: http://localhost:5173/doctor

1. First time: click **Create an account** and complete the sign-up form. The email and
   password are your own choice; the email is only used as a login and is not verified.
2. Sign in. The queue lists waiting patients; open one to see the case sheet.

To test both roles together, keep the patient and doctor pages open in two tabs.

## 5. Stop and restart

- **Stop**: press `Ctrl + C` in each terminal.
- **Start again**: dependencies and `.env` are already in place, so only two commands are
  needed, each in its own terminal:

  ```
  cd server
  npm run dev
  ```

  ```
  cd client
  npm run dev
  ```

Run `npm install` again only after pulling new code that changed a `package.json`.

---

## Troubleshooting

| Symptom                                                              | Cause and fix                                                                                                                                          |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `'node' is not recognized` / `command not found: npm`                | Node.js is not installed or not on `PATH`. Install it, then open a new terminal.                                                                       |
| `running scripts is disabled on this system`                         | PowerShell execution policy. Use Command Prompt.                                                                                                       |
| Backend exits with `.env: not found`                                 | `server/.env` is missing or misnamed (for example `.env.txt`). Redo step 2.2.                                                                          |
| Backend exits with `JWT_SECRET is missing or shorter than 32 characters` | `JWT_SECRET` is not set in `server/.env`, or is too short.                                                                                         |
| Backend prints `WARNING: the database is not set up`; API calls fail with `503` "The database is not set up yet" | `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` or `FIREBASE_PRIVATE_KEY` is missing in `server/.env`. Redo step 2.2. |
| API calls fail with `503` "FIREBASE_PRIVATE_KEY ... is not a valid key" | The private key was cut off or split over several lines. Paste the whole value on one line, inside double quotes.                                    |
| API calls fail with `500` right after entering a name                | The Firebase values belong to a different or deleted service account. Check the backend terminal for the error.                                        |
| `EADDRINUSE` / "Port 4000 (or 5173) is already in use"               | Another instance is already running. Stop it (`Ctrl + C` in its terminal), or close all terminals and start again.                                     |
| Frontend loads but every action shows an error                       | The backend is not running. Check the first terminal and http://localhost:4000/api/health.                                                             |
| No microphone button or no audio                                     | `speechEnabled` is `false` in `/api/health`, meaning `SARVAM_API_KEY` is missing. Also check the mute button at the top of the screen.                  |
| Microphone button shows "not allowed"                                | Microphone permission was denied. In Chrome, click the icon at the left of the address bar, set **Microphone** to **Allow**, and reload.                |
| Assistant replies "busy, try again"                                  | The LLM provider's rate limit was hit. Wait a few seconds and send again.                                                                              |

When reporting a problem, include the output of both terminals and a screenshot of the browser.

---

## More documentation

- [`server/README.md`](server/README.md): backend commands, scripts and folder layout
- [`client/README.md`](client/README.md): frontend commands and folder layout

The two apps are independent: each has its own `package.json`, and neither imports from the
other.
