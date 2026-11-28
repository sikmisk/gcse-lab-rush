# GCSE Lab Rush

Three AQA GCSE science quiz games on one website:

| Folder | Game | Subject | Multiplayer |
|---|---|---|---|
| `flame-test/` | Flame Test | Chemistry | Hot Tube |
| `evolution/` | Evolution | Biology | Mitosis |
| `escape-velocity/` | Escape Velocity | Physics | Half-Life |

`index.html` is the landing page where players pick a subject. `shared/` holds the multiplayer code (`net.js`) and the one settings file you edit (`config.js`). There is no build step: the files you see are exactly what the website serves.

---

# How to put it live

You'll do this in two parts. Part 1 gets the website online with GitHub Pages (about 10 minutes). Part 2 adds Supabase so multiplayer rooms work on any network, including school Wi-Fi (about 10 more minutes). Both are free.

The games work after Part 1 alone. Without Supabase, multiplayer uses direct peer-to-peer connections, which usually work at home but are often blocked on school networks. Part 2 fixes that.

## Part 1: Put the website on GitHub Pages

You already did this once for Excited State, so it will feel familiar.

### 1. Make a new repository

1. Go to [github.com/new](https://github.com/new) and sign in as **sikmisk**.
2. **Repository name:** `gcse-lab-rush` (this becomes part of the web address).
3. Choose **Public**. GitHub Pages is free only for public repositories.
4. Leave "Add a README file" **unticked** (this folder already has one).
5. Press **Create repository**.

### 2. Upload the files

1. Unzip `gcse-lab-rush-site.zip` on your computer. You should see `index.html`, `README.md` and the folders `flame-test`, `evolution`, `escape-velocity` and `shared`.
2. On your new repository's page, click the link **uploading an existing file**.
3. Open the unzipped folder, select **everything inside it** (not the folder itself) and drag it onto the GitHub page. `index.html` must end up at the top level of the repository, not inside another folder.
4. Wait for every file to finish uploading, then press **Commit changes** at the bottom.

Check: the repository's main page should list `index.html`, `README.md`, `flame-test`, `evolution`, `escape-velocity` and `shared`. If you instead see one folder (like `site`) containing everything, delete it and upload again, this time dragging the *contents*.

### 3. Turn on GitHub Pages

1. In the repository, open **Settings** (top bar), then **Pages** (left menu).
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/ (root)`, then press **Save**.
4. Wait 1 to 2 minutes and refresh the Pages settings. A box appears saying **Your site is live at** `https://sikmisk.github.io/gcse-lab-rush/`.

### 4. Test it

1. Open `https://sikmisk.github.io/gcse-lab-rush/`. You should see the landing page with the three games.
2. Click each game and check it loads. The **◀ All subjects** button in each game takes you back.
3. Try multiplayer: on one device press **create a room** in any game, then on another device open the same game and type the code. When the room opens, its status line says **peer-to-peer** (or **online server** once Part 2 is done).

Your Excited State site is not affected. It stays at `sikmisk.github.io/Excited-State`.

## Part 2: Turn on Supabase for multiplayer

Supabase gives the games a free "relay" server so players' browsers don't need to connect to each other directly. You don't need to create any database tables. You only copy two values into one file.

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and press **Start your project**. Sign in with **GitHub** (easiest).
2. If asked, create an organization (any name, **Free** plan).
3. Press **New project** and fill in:
   - **Name:** `gcse-lab-rush`
   - **Database password:** press **Generate a password** and save it in your password manager. The games never use it, but Supabase asks for it.
   - **Region:** **West EU (London)**, or whichever is closest to your players.
4. Press **Create new project** and wait about 2 minutes while it sets up.

### 2. Copy your Project URL and public key

1. In your project, press the **Connect** button at the top of the page, or go to **Project Settings** (gear icon) and then **API Keys**. The Project URL is also under **Project Settings > Data API**.
2. Copy the **Project URL**. It looks like `https://abcdefghijkl.supabase.co`.
3. Copy the **public** key. Depending on when your project was made it is called **anon public** (a long string starting `eyJ`) or **publishable** (starts `sb_publishable_`). Either works.

Do **not** copy the key called **service_role** or **secret**. That one gives full control of your project and must never go on a website. The anon / publishable key is designed to be public.

### 3. Paste them into `shared/config.js`

1. On GitHub, open your `gcse-lab-rush` repository, click the `shared` folder, then `config.js`.
2. Press the **pencil icon** (Edit this file).
3. Paste between the quotes, so it looks like this (with your own values):

   ```js
   window.KRILLIAN_CONFIG = {
     supabaseUrl: "https://abcdefghijkl.supabase.co",
     supabaseAnonKey: "eyJhbGciOi...your whole key...",
   };
   ```

4. Press **Commit changes** (twice, the second time in the pop-up).
5. Wait 1 to 2 minutes for GitHub Pages to update.

### 4. Test it

1. Open the site on two devices on different networks, for example a laptop on Wi-Fi and a phone on mobile data.
2. Create a room in any game. The status line should now say **Room open (online server)**.
3. Join from the other device with the code. Play a round.

If it still says **peer-to-peer**, the page you're looking at is an old copy: wait a minute and do a hard refresh (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac).

---

# Good to know

**What Supabase is used for.** Only for passing messages between players in a multiplayer room (Supabase Realtime "Broadcast" and "Presence"). No accounts, no tables, no personal data is stored. Daily rounds and practice still save progress on each player's own device, like before.

**Free plan limits.** The free plan includes 200 players connected at once and 2 million Realtime messages a month. The games are tuned to send few messages; one 5-minute game of 6 players uses very roughly 5,000 to 10,000 messages, so a class playing regularly fits comfortably. You can check usage in Supabase under **Reports** or **Usage**.

**Free projects pause after a week of no use.** If nobody plays for 7 days, Supabase pauses the project. The games notice and fall back to peer-to-peer automatically, so nothing breaks, but school networks may block that. To wake it, sign in to Supabase, open the project and press **Restore project**.

**Same-device testing.** Add `?net=local` to a game's address (for example `.../flame-test/?net=local`) to test multiplayer with several tabs on one computer, with no internet needed.

**Joining from the landing page.** Players can type a room code on the landing page and pick the game. You can also share a direct link: `https://sikmisk.github.io/gcse-lab-rush/flame-test/?room=ABCDE`.

**Updating the games later.** Edit a file on GitHub (pencil icon) and commit, or upload a replacement file with **Add file > Upload files**. The site updates within a couple of minutes.

**Custom web address (optional).** If you buy a domain, add it under **Settings > Pages > Custom domain**. Not needed.

# Troubleshooting

| What you see | What to do |
|---|---|
| GitHub shows a 404 page | Check Settings > Pages says the site is live, and that `index.html` is at the top level of the repository, not inside a folder. Wait 2 minutes after any change. |
| A game loads but looks unstyled or blank | A file is missing. Check each game folder has `index.html`, `game.js` and `questions.js`. |
| "No room with that code" | Both players must be in the **same game** (a Flame Test code won't work in Evolution). Check the 5 letters. |
| Status says peer-to-peer after adding Supabase | Hard refresh. Check the URL and key in `shared/config.js` are inside the quotes with no spaces. |
| Rooms worked before but now won't connect | Your Supabase project may be paused. Restore it in the Supabase dashboard. |
| Supabase shows an error about private channels | In Supabase go to **Realtime > Settings** and make sure **Allow public access** is on (it is by default). |

---

# For developers

- Each game is host-authoritative: the host's browser runs the game; other players send answers and receive state.
- `shared/net.js` picks a transport: Supabase Realtime when `config.js` is filled in, else PeerJS (WebRTC via the free public broker), else BroadcastChannel in previews. Force one with `?net=supabase`, `?net=peer` or `?net=local`.
- Supabase channels are named `krillian:<game-prefix><CODE>`. The host tracks presence key `host`; players use random ids. Fast messages (`heat`, `typing`) are throttled to save quota.
- Progress is stored in `localStorage` under `ft.v1`, `ev.v1` and `esc.v1`. The landing page reads these to show streaks, and the games share the player's name.
- Question banks live in each game's `questions.js` (see the comment at the top of each file for the format).

# Licence

© 2026 Sikmisk Labs. All rights reserved. This is not open source: the code, questions and artwork may not be copied, reused or redistributed without permission. See [LICENSE](LICENSE).
