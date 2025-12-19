# 🗄️ Supabase Hall of Shame Setup Guide

## 📋 Overview

This guide will help you set up the "Hall of Shame" leaderboard feature using Supabase as your database.

## 🚀 Step 1: Create Supabase Account

1. Go to https://supabase.com/
2. Click "Start your project"
3. Sign up (free tier is more than enough)
4. Create a new project
   - Choose a project name (e.g., "proof-of-sin")
   - Choose a database password
   - Select a region close to you

Wait ~2 minutes for your database to be provisioned.

## 🗄️ Step 2: Create Database Table

1. In your Supabase dashboard, click **"SQL Editor"** in the left sidebar
2. Click **"New Query"**
3. Copy and paste this SQL code:

```sql
-- 创建耻辱殿堂表
CREATE TABLE hall_of_shame (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT NOT NULL,
  loss_amount NUMERIC NOT NULL,
  job_title TEXT NOT NULL,
  confession TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引以提高查询性能
CREATE INDEX idx_hall_of_shame_loss ON hall_of_shame(loss_amount DESC);
CREATE INDEX idx_hall_of_shame_created ON hall_of_shame(created_at DESC);

-- 启用 Row Level Security (RLS)
ALTER TABLE hall_of_shame ENABLE ROW LEVEL SECURITY;

-- 允许所有人查看（匿名读取）
CREATE POLICY "Allow anonymous read access" ON hall_of_shame
  FOR SELECT
  USING (true);

-- 允许所有人插入（匿名写入）
CREATE POLICY "Allow anonymous insert" ON hall_of_shame
  FOR INSERT
  WITH CHECK (true);
```

4. Click **"Run"** (or press F5)
5. You should see "Success. No rows returned"

## 🔑 Step 3: Get Your API Credentials

1. In the Supabase dashboard, click **"Settings"** (gear icon) in the left sidebar
2. Click **"API"** in the settings menu
3. You'll see two important values:

   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon/public key** (looks like: `eyJhbGc...long string...`)

## ⚙️ Step 4: Configure Your Project

Open `index.html` and find these lines (around line 316):

```javascript
// TODO: Replace with your actual Supabase credentials
const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';
```

Replace them with your actual credentials:

```javascript
const SUPABASE_URL = 'https://xxxxxxxxxxxxx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGc...your-actual-key-here...';
```

## ✅ Step 5: Test It!

1. **Restart your server** (if running):
```bash
# Stop server (Ctrl+C)
npm start
```

2. **Open the app**: http://localhost:3000

3. **Submit a confession**:
   - Enter a nickname (e.g., "DegenApe420")
   - Enter loss amount (e.g., "$5000")
   - Write a confession
   - Click "FORGIVE ME FATHER"

4. **Check the Hall of Shame**:
   - Scroll down to see the leaderboard
   - Your entry should appear (after ~1 second)

## 🔍 Verify in Supabase

1. Go to Supabase dashboard
2. Click **"Table Editor"**
3. Select **"hall_of_shame"** table
4. You should see your entry!

## 📊 Features

### What Gets Saved
- ✅ Username (nickname)
- ✅ Loss Amount (numeric value)
- ✅ Job Title (extracted from AI roast)
- ✅ Confession text
- ✅ Timestamp

### Hall of Shame Display
- 🏆 Top 10 biggest losses
- 🥇 Gold/Silver/Bronze styling for top 3
- 📊 Ranks from 1-10
- 🔄 Auto-updates after new submissions
- ✨ Fade-in animations
- 📱 Responsive design

### UI Features
- **Rank**: Position in leaderboard
- **Sinner**: Their chosen nickname
- **Donation**: Loss amount (formatted, e.g., "$5.0K")
- **New Career**: The funny job title from AI

## 🔒 Security Notes

### Row Level Security (RLS)
The SQL setup enables RLS with these policies:
- ✅ Anyone can **READ** (view leaderboard)
- ✅ Anyone can **INSERT** (submit their sins)
- ❌ No one can **UPDATE** or **DELETE** (permanent record)

### Why It's Safe
- Your `anon/public` key is safe to expose in frontend code
- RLS policies prevent unauthorized modifications
- No sensitive data is stored
- Users can't delete others' entries

### Optional: Add Rate Limiting
If you want to prevent spam, add this policy:

```sql
-- Limit to 1 submission per minute per IP (requires custom function)
CREATE OR REPLACE FUNCTION check_rate_limit()
RETURNS BOOLEAN AS $$
BEGIN
  -- Add your rate limiting logic here
  RETURN true;
END;
$$ LANGUAGE plpgsql;
```

## 🎨 Customization

### Change Top N
To show more/fewer entries, edit this line in `index.html`:

```javascript
.limit(10)  // Change 10 to any number
```

### Styling
All styles are in the `<style>` section:
- `.hall-of-shame` - Main container
- `.leaderboard-table` - Table styles
- `.rank-1`, `.rank-2`, `.rank-3` - Medal colors

### Job Title Extraction
The AI automatically assigns job titles like:
- "Chief of Non-Fungible McNuggets"
- "McFlurry Machine Repair Guy"
- "Drive-Thru Energy Manager"

If you want custom default titles, edit the `extractJobTitle()` function.

## 🐛 Troubleshooting

### Leaderboard shows "[SUPABASE NOT CONFIGURED]"
- ✅ Check SUPABASE_URL and SUPABASE_ANON_KEY are set correctly
- ✅ Make sure there are no typos
- ✅ Ensure you're not using the placeholder values

### Error: "Failed to load leaderboard"
- ✅ Check SQL table was created successfully
- ✅ Verify RLS policies are enabled
- ✅ Check browser console for detailed errors

### Entries not saving
- ✅ Make sure you entered a nickname
- ✅ Check Supabase dashboard for errors
- ✅ Verify INSERT policy is enabled

### Can't see my entry
- ✅ Wait 1-2 seconds for auto-refresh
- ✅ Check if your loss amount is in top 10
- ✅ Refresh the page manually

## 📈 Monitoring

### View All Entries
In Supabase:
1. Go to **Table Editor**
2. Select **hall_of_shame**
3. See all submissions

### Run Queries
In SQL Editor, try:

```sql
-- See total losses
SELECT SUM(loss_amount) as total_losses FROM hall_of_shame;

-- See average loss
SELECT AVG(loss_amount) as avg_loss FROM hall_of_shame;

-- See most common job titles
SELECT job_title, COUNT(*) as count 
FROM hall_of_shame 
GROUP BY job_title 
ORDER BY count DESC;

-- See biggest single loss
SELECT username, loss_amount 
FROM hall_of_shame 
ORDER BY loss_amount DESC 
LIMIT 1;
```

## 🚀 Advanced: Enable Realtime

Want live updates without refresh? Enable Supabase Realtime:

1. In Supabase dashboard, go to **Database** → **Replication**
2. Enable replication for `hall_of_shame` table
3. Add this code to `index.html`:

```javascript
// Subscribe to changes
supabase
  .channel('hall_of_shame_changes')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'hall_of_shame' },
    (payload) => {
      console.log('New entry!', payload);
      loadLeaderboard(); // Reload automatically
    }
  )
  .subscribe();
```

## 📝 Notes

- Free tier: 500MB database, 2GB bandwidth/month
- Plenty for thousands of submissions
- Can upgrade if needed
- Data persists forever (unless you delete)

---

## ✅ Checklist

- [ ] Created Supabase account
- [ ] Created new project
- [ ] Ran SQL to create table
- [ ] Copied Project URL
- [ ] Copied anon/public key
- [ ] Updated `index.html` with credentials
- [ ] Restarted server
- [ ] Tested submission
- [ ] Verified in leaderboard
- [ ] Checked Supabase dashboard

**That's it! Your Hall of Shame is ready!** 🏆💀🔥

