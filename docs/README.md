# 10X Ultra Network - Group Chat Platform

A modern, real-time group chat platform built for small communities focused on business, finance, AI, and entrepreneurship.

## Features

✅ Password-protected entry gate  
✅ User authentication & profiles  
✅ Real-time group chat across 5 categories (general, business, finance, AI, entrepreneurship)  
✅ Side navigation with links to external platforms (Instagram, TikTok, X, LinkedIn, Handshake, Claude AI, ChatGPT)  
✅ Responsive mobile design  
✅ Zero maintenance - fully serverless  

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Supabase (PostgreSQL + Auth)
- **Hosting**: Vercel (free tier)
- **Styling**: CSS3 with responsive design

## Quick Start

### Prerequisites

1. Node.js 16+ installed
2. A Supabase account (free at supabase.com)
3. A Vercel account (free at vercel.com)

### Step 1: Setup Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once created, go to your project settings and note:
   - **Project URL** (looks like: `https://xxxx.supabase.co`)
   - **Anon Key** (under API section)

3. In the Supabase dashboard, go to SQL Editor and run these queries to set up your database:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  display_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create messages table
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50) NOT NULL DEFAULT 'general',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Public profiles are viewable by everyone" 
  ON profiles FOR SELECT 
  USING (true);

CREATE POLICY "Users can update their own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id);

-- Create RLS policies for messages
CREATE POLICY "Messages are viewable by everyone" 
  ON messages FOR SELECT 
  USING (true);

CREATE POLICY "Users can insert their own messages" 
  ON messages FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_messages_category ON messages(category);
CREATE INDEX idx_messages_created_at ON messages(created_at);
CREATE INDEX idx_messages_user_id ON messages(user_id);
```

### Step 2: Local Setup

1. Clone or download this project
2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_KEY=your-anon-key
VITE_MASTER_PASSWORD=choose-your-password
```

Replace with your actual Supabase credentials.

4. Run locally:
```bash
npm run dev
```

Visit `http://localhost:3000` and test with:
- **Master Password**: (whatever you set in .env.local)
- **Email**: test@example.com
- **Password**: testpassword123

### Step 3: Deploy to Vercel

1. Push your code to GitHub (create a free repo)
2. Go to [vercel.com](https://vercel.com) and sign up
3. Click "New Project" → Select your GitHub repo
4. In Environment Variables, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_KEY`
   - `VITE_MASTER_PASSWORD`
5. Click Deploy

Your site will be live at a Vercel URL!

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── SideNav.jsx        # Navigation with category & platform links
│   │   └── ChatWindow.jsx     # Message display
│   ├── pages/
│   │   ├── PasswordGate.jsx   # Master password entry
│   │   ├── Auth.jsx           # Login/signup
│   │   ├── ChatApp.jsx        # Main chat interface
│   │   └── Profile.jsx        # User profile management
│   ├── styles/
│   │   ├── *.css              # Component styles
│   ├── lib/
│   │   └── supabase.js        # Supabase client config
│   ├── App.jsx                # Main app component
│   └── main.jsx               # React entry point
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
├── package.json               # Dependencies
└── README.md                  # This file
```

## Customization

### Change the Master Password
Edit `.env.local`:
```
VITE_MASTER_PASSWORD=your-new-password
```

### Update Site Name
In `src/pages/PasswordGate.jsx` and `src/components/SideNav.jsx`, change "10X Ultra Network" to your group name.

### Customize External Platform Links
In `src/components/SideNav.jsx`, edit the `platforms` array to add/remove links:
```javascript
{
  name: 'Your Platform',
  url: 'https://yourlink.com',
  icon: YourIcon,
  color: '#color-code',
}
```

### Add More Chat Categories
In `src/pages/ChatApp.jsx`, add to the `categories` array:
```javascript
const categories = ['general', 'business', 'finance', 'ai', 'entrepreneurship', 'your-new-category'];
```

## Features Explained

### Password Gate
- Single master password protects access
- Uses browser sessionStorage (password only needed once per session)

### Authentication
- Supabase Auth handles sign-up & login
- No passwords stored in your code
- Email confirmation available

### Real-time Chat
- Messages appear instantly using Supabase's real-time subscriptions
- Organized by category/channel
- Shows who posted and when

### User Profiles
- Each user can customize their display name & bio
- Profile accessible from chat header

### Platform Navigation
- Quick links to 7 platforms (Instagram, TikTok, X, LinkedIn, Handshake, Claude AI, ChatGPT)
- Styled side panel for easy access

## Common Issues

**"Missing Supabase environment variables"**
- Make sure `.env.local` exists with correct keys

**"Messages not appearing"**
- Check Supabase RLS policies are created
- Verify user is logged in

**"Can't sign up"**
- Go to Supabase → Auth → Users to check user records
- Ensure database tables exist

**"Site too slow"**
- On free Supabase, cold starts may take 5-10 seconds initially
- Consider upgrading for production use

## Scaling for More Users

This setup handles 5-25 users comfortably on free tier. For larger groups:
1. Upgrade Supabase to Pro plan ($25/mo)
2. Add message pagination/search
3. Implement user roles/permissions
4. Add file/image upload
5. Set up moderation tools

## Costs

- **Supabase**: Free tier (up to 100 active users), then $25/month
- **Vercel**: Free tier (unlimited deployments), paid plans if needed
- **Total for your group**: $0-25/month

## Support

- Supabase Docs: https://supabase.com/docs
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev

---

Built with ❤️ for your 10X community. Happy chatting!
