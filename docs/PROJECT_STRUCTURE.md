# Project File Structure & Explanation

This document explains what each file does. Don't worry if you don't understand it all - Claude Code will handle the technical parts.

## Root Level Files

### `package.json`
- List of all code libraries (dependencies) needed
- Scripts to run the app (`npm run dev`, `npm run build`)
- **Don't edit** unless adding new features

### `.env.local`
- Your secret credentials go here:
  - Supabase URL
  - Supabase API key
  - Master password
- **Keep private!** Never share or commit to GitHub
- **Create this manually** - it's not included in the files

### `.env.example`
- Template showing what variables you need
- Shows you what to create in `.env.local`
- Reference only - don't edit

### `.gitignore`
- Tells Git which files to ignore
- Prevents `.env.local` and `node_modules/` from being uploaded
- Don't edit unless you know what you're doing

### `vite.config.js`
- Configuration for the development server
- Tells the build tool how to compile your code
- Don't edit unless you're an advanced developer

### `index.html`
- The main HTML page your app runs in
- Very simple - just loads React
- Only edit the `<title>` if you want to change page name

---

## Source Code (`src/` folder)

### `src/main.jsx`
- **Entry point** - where React starts
- Loads the App component
- Don't edit

### `src/App.jsx`
- **Main app logic**
- Handles:
  - Password gate (master password check)
  - Authentication (login/signup)
  - Page routing (which page to show)
- You can edit if adding new pages

### `src/lib/supabase.js`
- Connection to Supabase backend
- Initializes the database connection
- Don't edit unless moving to different database

---

## Pages (`src/pages/` folder)

These are the different screens users see:

### `PasswordGate.jsx`
- **First screen** - password entry
- Master password verification
- Stores password in session storage
- User sees: password input field
- **Edit this to change**: Password welcome message, styling

### `Auth.jsx`
- **Sign up / Login screen**
- Handles user registration and login
- Creates profile in database
- User sees: Email input, password input, sign up/login button
- **Edit this to change**: Button text, welcome message

### `ChatApp.jsx`
- **Main chat interface** (biggest file)
- Handles:
  - Real-time message fetching
  - Sending messages
  - Category/channel switching
  - Logout
- User sees: Chat window, message input, header
- **Edit this to change**: Channel names, chat behavior

### `Profile.jsx`
- **User profile page**
- Shows email, edit display name and bio
- Accessible from top-right profile button
- User sees: Display name, bio, save button
- **Edit this to change**: Profile fields, styling

---

## Components (`src/components/` folder)

### `SideNav.jsx`
- **Left sidebar** on chat screen
- Shows:
  - Channel list (general, business, finance, ai, entrepreneurship)
  - Platform links (Instagram, TikTok, X, LinkedIn, Handshake, Claude, ChatGPT)
- **Edit this to change**:
  - Channel names/icons
  - Add/remove platform links
  - Sidebar styling

### `ChatWindow.jsx`
- **Message display area**
- Shows all messages in selected channel
- Formats messages with timestamps
- Auto-links URLs
- **Edit this to change**:
  - Message styling
  - Timestamp format
  - URL handling

---

## Styles (`src/styles/` folder)

These CSS files control the visual appearance:

### `App.css`
- Global styles (background, loading animation)
- Root styling for entire app

### `PasswordGate.css`
- Password gate page styling

### `Auth.css`
- Sign up/login page styling

### `ChatApp.css`
- Main chat interface styling
- Header, input box, mobile responsiveness

### `SideNav.css`
- Sidebar styling
- Channel buttons, platform links
- Mobile menu (slides in/out)

### `ChatWindow.css`
- Message display styling
- Message bubbles, timestamps
- Scrolling

### `Profile.css`
- Profile page styling
- Form inputs, buttons

---

## How Files Work Together

### When User Visits Site:

1. Browser loads `index.html`
2. `index.html` runs `src/main.jsx`
3. `main.jsx` loads `App.jsx`
4. `App.jsx` checks:
   - Is password verified? → Show PasswordGate
   - Is user logged in? → Show ChatApp
   - Otherwise → Show Auth
5. User components load their CSS files
6. Supabase connection handles database

### When User Sends Message:

1. User types in input (ChatApp.jsx)
2. User clicks Send button
3. Message inserted into Supabase `messages` table
4. Real-time subscription (ChatWindow.jsx) detects new message
5. Message instantly appears on screen

### When User Changes Channel:

1. User clicks channel button (SideNav.jsx)
2. Category changes in ChatApp.jsx
3. ChatApp fetches new messages from Supabase
4. ChatWindow displays the new category's messages

---

## Database Tables (Supabase)

### `profiles` table
Columns: `id`, `display_name`, `email`, `bio`, `avatar_url`, `created_at`, `updated_at`

### `messages` table
Columns: `id`, `user_id`, `content`, `category`, `created_at`

### How They Connect:
- `messages.user_id` → `profiles.id` (each message knows who sent it)
- When app displays message, it joins these tables to show sender's name

---

## Customization Cheat Sheet

| Want to Change | Edit File |
|---|---|
| Site name | `src/pages/PasswordGate.jsx`, `src/components/SideNav.jsx` |
| Master password | `.env.local` |
| Channel names | `src/pages/ChatApp.jsx` |
| Platform links | `src/components/SideNav.jsx` |
| Colors | `src/styles/*.css` (look for #667eea, #764ba2) |
| Welcome message | `src/pages/Auth.jsx` |
| Profile fields | `src/pages/Profile.jsx` |

---

## Don't Touch

- `src/lib/supabase.js` (unless moving databases)
- `vite.config.js` (unless you know Vite)
- `package.json` (unless adding packages)
- `index.html` (mostly - just change title if needed)
- Any file in `node_modules/` (added by npm install)

---

## For Claude Code

If you give these files to Claude Code, you can ask it to:
- "Change the site name to [YourName]"
- "Add a new channel called [Name]"
- "Change the gradient colors to [Color1] and [Color2]"
- "Add a new platform link to [Platform]"
- "Fix [specific bug]"

Claude Code will edit the right files automatically.

---

That's it! You now understand the structure. Ready to deploy? See SETUP_GUIDE.md
