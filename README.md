# Soch. Satire. Sanskar.
> **"Where Faith Meets Thought, Satire Meets Sense, and Politics Meets Reality."**
> A modern, fast, static-first Indian digital magazine and social commentary platform blending **Spirituality**, **Mad Advertising Satire**, and **Politics & Current Affairs**.

---

## 🚀 Quick Start Guide

### 1. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 2. Run Locally in Development Mode
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 Deploy to Vercel (Ready Out-of-the-Box)

This project is built using a static-first React + Vite + TypeScript architecture that deploys to Vercel in seconds with 0 configuration.

### Option A: Via Vercel Web Dashboard
1. Push this repository to **GitHub / GitLab / Bitbucket**.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your repository.
4. Framework Preset will auto-detect as **Vite**.
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**.

### Option B: Via Vercel CLI
```bash
npm i -g vercel
vercel
```

---

## 🛠️ Content & Contact Customization Guide

### 1. Where to Change Contact Information
All contact details (Email, WhatsApp number, Phone, Social Profiles) are centralized in a single file:
👉 **`src/data/siteData.ts`** -> Look for `CONTACT_INFO`:
```typescript
export const CONTACT_INFO: ContactInfo = {
  email: "hello@yourdomain.com",
  phone: "+91 98765 43210",
  whatsapp: "https://wa.me/919876543210?text=Hello",
  whatsappNumber: "+91 98765 43210",
  instagram: "https://instagram.com/yourhandle",
  linkedin: "https://linkedin.com/company/yourhandle",
  youtube: "https://youtube.com/@yourhandle",
  twitter: "https://x.com/yourhandle",
  location: "New Delhi & Bengaluru, India",
};
```
Updating this object will automatically update:
- The sticky navigation
- The compact contact strip on **every page**
- The footer
- The dedicated `/contact` page

---

### 2. Where to Add or Edit Articles & Memes
Content is managed inside **`src/data/siteData.ts`**:
- **Articles** (`SAMPLE_ARTICLES`): Add objects with `slug`, `title`, `excerpt`, `content` (paragraphs), `image`, `category` (`'spirituality' | 'mad-advertising' | 'politics'`), `author`, `readingTime`, `tags`.
- **Mad Advertising Memes** (`SAMPLE_MEMES`): Add objects with `title`, `caption`, `image`, `brandOrSubject`, `categoryTag`, and `viralScore`.

---

### 3. How to Connect a Live Database / CMS Later

The platform has a modular storage adapter located in **`src/utils/storage.ts`**:
- **Comments**: Currently saves to browser `localStorage` with instant live rendering and nested replies.
- **To connect Supabase / Firebase / Sanity**:
  1. Replace `getCommentsForPost` with an `async fetch` to your Supabase/Firebase collection.
  2. Replace `saveCommentForPost` with a `POST` request to your API route or database client.
  3. No changes to UI components are needed.

---

### 4. How to Change Custom Domain
1. In your **Vercel Project Settings**, go to the **Domains** tab.
2. Enter your custom domain (e.g. `soch-satire-sanskar.com` or `yourdomain.in`).
3. Set up the DNS `CNAME` or `A` records as shown in your DNS provider (GoDaddy, Cloudflare, Namecheap).

---

## 🎨 Visual Identity & Palette
- **Deep Charcoal**: `#171717` (Navigation, Headings, Footer)
- **Warm Saffron**: `#F59E0B` (Buttons, Highlights, Badges)
- **Off White**: `#FAF7F0` (Editorial Canvas Background)
- **Deep Red**: `#B91C1C` (Satire Accents & Highlights)
- **Editorial Typography**: Playfair Display (Serif) + Plus Jakarta Sans (Body)
