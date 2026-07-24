# Complete Setup Guide - 10X Ultra Network

This guide walks you through deploying your group chat website step-by-step.

## Table of Contents
1. [Supabase Setup](#supabase-setup)
2. [Local Development](#local-development)
3. [Deploy to Vercel](#deploy-to-vercel)
4. [Post-Launch Checklist](#post-launch-checklist)

---

## Supabase Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up or log in with GitHub/Google
4. Click "New Project"
5. Fill in:
   - **Name**: `10x-network` (or your choice)
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your users
6. Wait for project to initialize (2-3 minutes)

### 2. Get Your Credentials

1. In your Supabase dashboard, go to **Settings** (gear icon)
2. Under "API", copy:
   - **Project URL** (e.g., `https://xxxxxx.supabase.co`)
   - **Anon key** (long string starting with `eyJ...`)
3. Save these - you'll need them soon

### 3. Create Database Tables

1. In Supabase, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Paste the entire SQL code below:

```sql
-- ============================================
-- PROFILES TABLE - User information
-- ============================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  display_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  bio TEXT DEFAULT '',
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- MESSAGES TABLE - Chat messages
-- ============================================
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50) NOT NULL DEFAULT 'general',
  created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PROFILES - Security Policies
-- ============================================
CREATE POLICY "Anyone can view profiles" 
  ON profiles FOR SELECT 
  USING (true);

CREATE POLICY "Users can update own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id);

CREATE POLICY "New users can create profile" 
  ON profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- ============================================
-- MESSAGES - Security Policies
-- ============================================
CREATE POLICY "Anyone can view messages" 
  ON messages FOR SELECT 
  USING (true);

CREATE POLICY "Authenticated users can post messages" 
  ON messages FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_messages_category ON messages(category);
CREATE INDEX idx_messages_user_id ON messages(user_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX idx_profiles_email ON profiles(email);
```

4. Click **Run** (or Ctrl+Enter)
5. You should see "Success" message

### 4. Enable Email Auth

1. Go to **Authentication** (left sidebar)
2. Click **Providers**
3. Find "Email" and toggle it **ON**
4. Scroll down and **confirm** any prompts

### 5. Test Supabase Connection

1. Go to **SQL Editor**
2. Run this test query:
```sql
SELECT * FROM profiles LIMIT 1;
```
3. Should return empty results (no error = working!)

---

## Local Development

### 1. Download Project Files

You should have these files already:
- `package.json`
- `README.md`
- `src/` folder (with all components)
- `vite.config.js`
- `index.html`
- And other files...

### 2. Install Dependencies

Open terminal in project folder and run:
```bash
npm install
```

This downloads React, Supabase, and other libraries (~200MB).

### 3. Create Environment File

Create a new file called `.env.local` in your project root (same level as `package.json`):

```
VITE_SUPABASE_URL=https://your-project-url.supabase.co
VITE_SUPABASE_KEY=your-anon-key-here
VITE_MASTER_PASSWORD=welcome123
```

**Replace** the URL and key with your actual Supabase credentials from Step 2 above.

**Change** `welcome123` to something secure (you can change anytime).

### 4. Run Local Server

```bash
npm run dev
```

Output will show:
```
  ➜  Local:   http://localhost:3000/
```

Open that URL in your browser.

### 5. Test Everything

1. **Password Gate**: Enter your master password → click Enter
2. **Sign Up**: 
   - Display Name: "John Doe"
   - Email: "john@example.com"
   - Password: "TestPass123!"
   - Click "Create Account"
3. **Check Email**: Look for Supabase confirmation email (may take 1 min)
   - Click the confirmation link
4. **Sign In**: Use the email/password you just created
5. **Chat**: Type a message in #general → hit Send
   - Message should appear instantly
6. **Try Channels**: Click on #business, #finance, etc.
7. **Profile**: Click your name in top right → edit profile
8. **External Links**: Click platform icons to verify they open correct sites

**Everything working?** → Ready to deploy!

---

## Deploy to Vercel

### 1. Push to GitHub

If you're not comfortable with GitHub, you can also deploy directly to Vercel (see Alternative below).

1. Go to [github.com](https://github.com) and sign up/login
2. Click **New repository**
3. Name it `10x-network` (or your choice)
4. Click **Create repository**
5. Follow the instructions to upload your files:

```bash
# In your project terminal
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/10x-network.git
git push -u origin main
```

### 2. Deploy via Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** → choose "Continue with GitHub"
3. Authorize Vercel to access GitHub
4. Click **Import Project**
5. Find and select your `10x-network` repository
6. Click **Import**
7. Under "Environment Variables", add 3 variables:

| Key | Value |
|-----|-------|
| `VITE_SUPABASE_URL` | Your Supabase Project URL |
| `VITE_SUPABASE_KEY` | Your Supabase Anon Key |
| `VITE_MASTER_PASSWORD` | Your chosen password |

8. Click **Deploy**
9. Wait for deployment (2-5 minutes)
10. You'll get a URL like: `https://10x-network.vercel.app`

### 3. Test Live Site

1. Open your Vercel URL
2. Enter master password
3. Sign up and test messages
4. Share URL with your group!

### Alternative: Direct Vercel Deployment (No GitHub)

If you don't want to use GitHub:

1. Download/export your project as `.zip`
2. Go to [vercel.com](https://vercel.com)
3. Click **New Project**
4. Select **Project Templates** → Choose **React**
5. Follow prompts to upload files
6. Add environment variables (same as above)
7. Deploy

---

## Post-Launch Checklist

### Before Sharing with Your Group

- [ ] Test password gate works
- [ ] Test sign up/login
- [ ] Send test messages in each channel
- [ ] Test profile editing
- [ ] Test external platform links
- [ ] Try on mobile (use DevTools or real phone)
- [ ] Share URL and master password securely

### After Launch

- [ ] Save your Supabase credentials somewhere safe
- [ ] Monitor Supabase usage (free tier limits: 50k monthly active users)
- [ ] Consider backing up your database regularly
- [ ] Ask users for feedback on features/bugs

### Custom Tweaks (Optional)

**Change site name**:
- Edit `src/pages/PasswordGate.jsx` line with "10X Ultra Network"
- Edit `index.html` title

**Change master password**:
- Update `.env.local` and redeploy to Vercel

**Add/Remove categories**:
- Edit `src/pages/ChatApp.jsx` `categories` array

**Customize platform links**:
- Edit `src/components/SideNav.jsx` `platforms` array

---

## Troubleshooting

### "Missing Supabase environment variables"
- Make sure `.env.local` exists locally
- Make sure Vercel has the environment variables set
- Check spelling: `VITE_SUPABASE_URL` (not `SUPABASE_URL`)

### "Can't create account"
- Check Supabase Auth is enabled (Settings → Authentication → Providers)
- Check email is valid and unique
- Look in Supabase Auth → Users to see if account was created

### "Messages not appearing"
- Refresh page
- Check you're signed in
- Go to Supabase → SQL Editor → `SELECT * FROM messages LIMIT 10`
- If empty, no messages were inserted
- Check browser console for errors (F12)

### "Site loads but messages don't sync"
- Check RLS policies were created
- Check Supabase status page (status.supabase.com)
- Try incognito/private browsing

### "Deployed to Vercel but getting errors"
- Check Vercel build logs (Vercel dashboard → Deployments)
- Verify environment variables were added correctly
- Try redeploying: Vercel dashboard → Redeploy

### "Free tier limits exceeded"
- Supabase free tier: 50,000 monthly active users
- Vercel free tier: unlimited
- If needed, upgrade Supabase to Pro ($25/month)

---

## Getting Help

- **Supabase Issues**: https://supabase.com/docs
- **React Issues**: https://react.dev
- **Vercel Issues**: https://vercel.com/docs
- **General**: Check browser console (F12) for error messages

---

**You're all set! Your group chat is ready to launch.** 🚀

Share the link with your group and enjoy building together!
