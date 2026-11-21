# Customsitesnepal 🎁
> **We create custom websites for special occasions.**  
> **Hotline / WhatsApp**: [+977 9866266021](tel:+9779866266021)  
> **Architecture**: Built with **React 18 + Vue 3 + TypeScript + Tailwind CSS + Supabase + Vite**

---

## 🌟 Overview
**Customsitesnepal** is a modern website generator that allows anyone to create custom, zero-lag occasion microsites simply by entering basic details. All customized sites, contact inquiries, and custom domain orders are connected and securely saved in our **Supabase Cloud Backend**.

---

## 🗄️ Supabase Cloud Backend Configuration
- **Project Name**: `customsitesnepal`
- **Project ID / Ref**: `ksnwbcijvnsgnguagjde`
- **Region**: `ap-south-1` (Mumbai - optimal for Nepal & South Asia)
- **Status**: `ACTIVE_HEALTHY` (PostgreSQL 17)
- **Database Tables**:
  1. **`public.sites`**: Stores user-created occasion websites (slug, theme, message, photos, music, countdown, interactive effects, domain).
  2. **`public.inquiries`**: Stores quote requests & customer inquiries submitted from the website.
  3. **`public.orders`**: Stores custom domain requests and packaging orders.
- **Security**: Row Level Security (RLS) enabled on all tables with secured policies.

---

## ✨ Features
1. **5 Signature Occasion Sites**:
   - 🎂 **Birthday Bash**: Confetti blast, floating balloons, interactive birthday cake candle blowout, countdown, and photo memories.
   - 💍 **Golden Anniversary**: Burgundy & champagne gold luxury theme, love timeline, polaroid memory wall, and Spotify romantic track.
   - 🌹 **Valentine's Day**: Flying hearts, sealed wax envelope reveal, scratch-to-reveal secret message, and love countdown.
   - 🥺 **Heartfelt Apology ("Sorry / Forgive Me")**: Gentle rain aesthetic, sincere confession letter, interactive "Forgiveness Meter" slider (0% to 100%), and calming acoustic guitar.
   - 💎 **Romantic Proposal ("Will You Marry Me?")**: Starlight celestial theme, interactive 3D velvet jewelry ring box (click to open the diamond ring), and fireworks on "YES!".

2. **Pinterest & Aesthetic Theme Importer**:
   - Paste any Pinterest pin or board link to extract dominant hex palettes, font pairings, and aesthetic vibes.
   - Curated moodboard presets: *Coquette Ribbon, Vintage 90s Polaroid, Midnight Celestial, Dark Academia, Cottagecore, Cyberpunk Neon*.

3. **Music & Audio System**:
   - Embed songs directly from **Spotify**, **YouTube**, **Apple Music**, or use curated ambient loops.
   - Interactive floating vintage vinyl record player widget that spins with animated equalizer bars.

4. **Flying Animations & Special Effects**:
   - **Flying Hearts**: 60fps canvas physics with glowing particles.
   - **Flying Balloons**: Realistic floating balloons with strings and click-to-pop confetti effects.
   - **Confetti & Sparkles**: High-performance celebratory bursts.
   - **Sealed Wax Envelopes & Mystery Scratch Cards**.

5. **Custom Domain & Gift Hamper QR Code Generator**:
   - Instant live subdomain: `https://customsitesnepal.com/site/{slug}`
   - Custom branded domain mapping (`www.customername.com`) with automated DNS setup (CNAME & A record).
   - High-resolution **QR Code generator** for printing directly on physical greeting cards, chocolate boxes, or gift hampers.

6. **Dual Framework (React 18 + Vue 3)**:
   - React 18 powers the Studio Builder, routing, and live preview rendering.
   - Vue 3 Single File Component (`VueThemeWidget.vue`) powers the reactive real-time aesthetic and color engine.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ or v24+
- npm or pnpm

### Running Locally
```bash
# Start development server
npm run dev

# Or build for production
npm run build
npm run preview
```
Visit `http://localhost:5173/` in your browser.

---

## 📞 Support & Inquiries
- **Company**: Customsitesnepal
- **Service**: We create custom websites for special occasions
- **Phone / WhatsApp**: +977 9866266021
