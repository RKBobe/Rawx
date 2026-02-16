# Rawxylvania: Dewillsville Chronicles 💊🏙️

A high-stakes, Telegram-integrated RPG built with **React**, **Phaser 3**, and **Supabase**. Navigate the gritty streets of Dewillsville, manage your production, and try to survive the mental toll of the RawxCoin economy.

## 🕹️ Core Mechanics

### 1. The Rawx Economy
* **Scrape & Cook:** Gather raw materials (Koke) and refine them into RawxCoins using the "5-3-1" recipe (5 Koke, 3 Soder, 1 Drawp).
* **The CAT System:** All actions (Robbery, Combat, Sales) are governed by a custom **Combat/Action Tracking (CAT)** system that factors in your Strength, Dexterity, and Luck.

### 2. The Feen & Sykodic Episodes (Status Effects)
This project features a complex "Sticky" state machine for mental health tracking:
* **Exposure:** Every cook increases your exposure to Rawx.
* **The Feen:** At high exposure, your CAT rolls are penalized, and the screen begins to jitter.
* **Sykodic Episode:** At 100% exposure, there is a random chance to "Snap." 
    * **Bonuses:** Double melee damage (Rawx Strength) and hyper-speed.
    * **Negatives:** Inverted controls, paranoia (cannot rob), and visual/haptic distortion.
    * **Recovery:** Must drop exposure below 40% (requiring multiple "Doses") to snap out.

## 🛠️ Tech Stack
* **Frontend:** React.js with Vite
* **Game Engine:** Phaser 3 (Street View & NPC AI)
* **Backend:** Supabase (Real-time Database & Auth)
* **Integration:** Telegram Mini Apps API (Haptics & User Sync)

## 🚀 Getting Started

1. **Clone the repo:**
   ```bash
   git clone [https://github.com/RKBobe/Rawx.git](https://github.com/RKBobe/Rawx.git)
