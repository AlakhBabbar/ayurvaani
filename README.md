# Ayurvaani

A hospital check-in app. A patient answers health questions in their own language, by tapping
through simple screens or by talking and typing. The doctor then sees the patient in a queue
with a ready-made case sheet in English.

The project has two parts, and both must be running at the same time:

| Folder   | What it is                                  | Runs at                |
| -------- | ------------------------------------------- | ---------------------- |
| `server` | The back end: stores data, talks to the AI  | http://localhost:4000  |
| `client` | The website that patients and doctors see   | http://localhost:5173  |

This guide takes you from nothing to a running app. No programming knowledge is needed. Follow
the steps in order and do not skip any. It takes about 15 minutes.

---

## Before you start

You need three things:

1. A computer with an internet connection (Windows or Mac).
2. The **Google Chrome** browser. The microphone features work best in Chrome.
3. **Two things from Alakh** (they are private, so they are not part of this download):
   - the **settings text** (a few lines that look like `NAME=value`)
   - the **database key file** (a file whose name ends in `.json`, for example
     `ayurvaani-7e596-firebase-adminsdk-xxxxx.json`)

   If you do not have both yet, ask for them before you go on. The app cannot start without them.

---

## Step 1: Install Node.js

Node.js is the program that runs this project.

1. Open https://nodejs.org in your browser.
2. Click the button that says **LTS** (the recommended version) and download it.
3. Open the downloaded file and click **Next** on every screen until it finishes. Keep all
   the default choices.
4. **Restart your computer** (this makes sure the next steps can find Node.js).

## Step 2: Open a terminal

A terminal is a window where you type commands. You type a line, press **Enter**, and wait
for it to finish before typing the next line.

- **Windows:** press the **Windows key**, type `cmd`, and press **Enter**. A black window
  called **Command Prompt** opens. (Use Command Prompt, not PowerShell.)
- **Mac:** press **Cmd + Space**, type `Terminal`, and press **Enter**.

Check that Node.js is installed. Type this and press Enter:

```
node -v
```

You should see a version number such as `v22.11.0`. It must be **20.19 or higher**. If you see
an error like "not recognized" or "command not found", restart the computer and try again; if
it still fails, repeat Step 1.

## Step 3: Download the project

1. Open https://github.com/AlakhBabbar/ayurvaani in your browser.
2. Click the green **Code** button, then **Download ZIP**.
3. Find the downloaded file `ayurvaani-main.zip` (usually in your **Downloads** folder).
4. Unzip it:
   - **Windows:** right-click the file, choose **Extract All...**, then **Extract**.
   - **Mac:** double-click the file.
5. You now have a folder called `ayurvaani-main`. Move it to your **Desktop** so it is easy
   to find. Open it and check that you can see two folders inside: `client` and `server`.

   If you see only another `ayurvaani-main` folder inside, open that one: the folder that
   directly contains `client` and `server` is the one that should sit on your Desktop.

> If you already use Git, you can instead run
> `git clone https://github.com/AlakhBabbar/ayurvaani.git` and use that folder. In the
> commands below, replace `ayurvaani-main` with `ayurvaani`.

## Step 4: Set up the server

Do this once.

### 4.1 Go to the server folder

In the terminal, type the line for your computer and press Enter.

Windows:

```
cd %USERPROFILE%\Desktop\ayurvaani-main\server
```

Mac:

```
cd ~/Desktop/ayurvaani-main/server
```

If you get "The system cannot find the path" or "No such file or directory", the folder is not
on your Desktop or has a different name. Fix that (see Step 3) and try again.

### 4.2 Install what the server needs

```
npm install
```

This downloads the building blocks the server uses. It can take a few minutes. Lines that
start with `npm warn` are normal. It is finished when you can type again.

### 4.3 Create the settings file

The server reads its settings from a file named `.env` inside the `server` folder. Create it
by copying the empty example.

Windows:

```
copy .env.example .env
notepad .env
```

Mac:

```
cp .env.example .env
open -e .env
```

A text editor opens. Now:

1. Select everything in the editor (**Ctrl + A** on Windows, **Cmd + A** on Mac) and delete it.
2. Paste the **settings text** you got from Alakh.
3. Save (**Ctrl + S** on Windows, **Cmd + S** on Mac) and close the editor.

### 4.4 Add the database key file

1. Copy the **database key file** (the `.json` file from Alakh) into the `server` folder, next
   to the `.env` file. Do not rename it.
2. Open the `.env` file again (`notepad .env` on Windows, `open -e .env` on Mac) and find the
   line that starts with `FIREBASE_SERVICE_ACCOUNT_PATH=`.
3. Make sure it ends with the exact name of the key file, with `./` in front. For example, if
   the file is named `ayurvaani-7e596-firebase-adminsdk-abc12.json`, the line must be:

   ```
   FIREBASE_SERVICE_ACCOUNT_PATH=./ayurvaani-7e596-firebase-adminsdk-abc12.json
   ```

4. Save and close.

### 4.5 Start the server

```
npm run dev
```

After a few seconds you should see:

```
API ready on http://localhost:4000/api
```

The server is now running. **Leave this terminal window open.** Closing it stops the server.

## Step 5: Set up the website

### 5.1 Open a second terminal

Open a **new** terminal window the same way as in Step 2. Keep the first one open: you will
end up with two windows, one for the server and one for the website.

### 5.2 Go to the client folder

Windows:

```
cd %USERPROFILE%\Desktop\ayurvaani-main\client
```

Mac:

```
cd ~/Desktop/ayurvaani-main/client
```

### 5.3 Install what the website needs

```
npm install
```

Again, this can take a few minutes, and `npm warn` lines are normal.

### 5.4 Start the website

```
npm run dev
```

After a few seconds you should see a line like:

```
Local:   http://localhost:5173/
```

**Leave this terminal window open too.**

## Step 6: Use the app

Open **Google Chrome** and go to these addresses.

### As a patient

Go to **http://localhost:5173**

1. Pick a language and continue.
2. Type a name.
3. Agree to start.
4. Choose how to answer:
   - **Step by step:** tap an answer on each screen.
   - **Talk or type:** describe the problem in your own words. To speak, tap the microphone
     button, talk, and tap it again when you finish. The first time, Chrome asks whether the
     site may use the microphone: click **Allow**.
5. Check the answers and send them. You get a token number.

### As a doctor

Go to **http://localhost:5173/doctor**

1. The first time, click **Create an account**, fill in the form, and submit it. You choose
   your own email and password here (it does not need to be a real email inbox).
2. After that, sign in with the same email and password.
3. You see the list of waiting patients. Click a patient to open their case sheet.

Tip: to try both sides at once, keep the patient page in one Chrome tab and the doctor page in
another.

## Stopping the app

In each of the two terminal windows, press **Ctrl + C** (on Windows, if it asks
"Terminate batch job (Y/N)?", type `Y` and press Enter). Then you can close the windows.

## Starting it again later

You do **not** need to install anything again. Each time you want to use the app:

1. Open a terminal, go to the server folder (Step 4.1), and run `npm run dev`.
2. Open a second terminal, go to the client folder (Step 5.2), and run `npm run dev`.
3. Open http://localhost:5173 in Chrome.

---

## If something goes wrong

**"node" or "npm" is not recognized / command not found**
Node.js is not installed, or the computer was not restarted after installing it. Do Step 1
again and restart.

**"running scripts is disabled on this system" (Windows)**
You are in PowerShell. Close it and open **Command Prompt** instead (Step 2).

**The server says ".env: not found"**
The settings file is missing or has the wrong name. Do Step 4.3 again. On Windows, make sure
the file is named exactly `.env` and not `.env.txt`.

**The server says "JWT_SECRET is missing or shorter than 32 characters"**
The settings text was not pasted completely. Open `.env` (Step 4.3), paste the full text from
Alakh again, save, and start the server again.

**The website opens, but shows an error when you type a name or sign in**
- Check that the first terminal still shows `API ready on http://localhost:4000/api`. If not,
  start the server again (Step 4.5).
- Check Step 4.4: the key file must be inside the `server` folder, and the name in the `.env`
  file must match it exactly.

**"Port 4000 is already in use" or "Port 5173 is already in use"**
The app is already running in another terminal window. Close all terminal windows and start
again from "Starting it again later".

**The microphone does not work**
- Use Google Chrome.
- Click the small icon at the left end of the address bar, find **Microphone**, set it to
  **Allow**, and reload the page.
- You can always type instead of speaking.

**No sound when the app should read text aloud**
Look for the speaker button at the top of the screen; if it shows as muted, tap it to turn the
sound on. Also check the computer's volume.

**Something else**
Take a screenshot of both terminal windows and of the browser page, and send them to Alakh.

---

## For developers

- [`server/README.md`](server/README.md): API setup, commands and folder layout
- [`client/README.md`](client/README.md): web app commands and folder layout

The two apps are independent: each has its own `package.json`, and nothing is imported from
one into the other. Secrets (`.env`, the database key file) are never committed.
