# 🌈 Magic Lantern PC Studio - Next-Gen Neon RGB Suite

Next-generation Web application to control your Bluetooth Neon RGB LED light directly from your Windows PC (using Google Chrome or Microsoft Edge) via the **Web Bluetooth API**. No Android emulator or mobile phone needed!

---

## 🚀 Next-Gen Features (Magic Lantern Mobile App me bhi nahi hain!)

### 1. 🖥️ Screen Ambilight Sync (Desktop / Movie / Game Ambient Sync)
*Mobile app PC ki screen nahi read kar sakta, lekin yeh Web Studio PC screen ko live mirror karta hai!*
- **Real-Time Monitor Sync:** YouTube videos, Netflix movies, anime, ya games (Valorant, GTA V, Cyberpunk 2077) ke dominant colors ko live sample karke strip par render karta hai (jaise Philips Hue ya SignalRGB).
- **Cinema Smoothing Filter:** EMA interpolation slider (Cinema Smooth vs Instant Gamer).
- **Gamut Vibrancy Boost:** Dark scenes me bhi rich, punchy colors pop karne ke liye 1.0x se 2.2x saturation boost.
- **Live Preview Swatch:** Screen preview aur sampled hex color real-time monitor hote hain.

---

### 2. 🎛️ Interactive DJ Beat Pad & Rave Soundboard
*Mobile app me koi tactile live performance pad nahi hota!*
- **8 Tactile Launchpad Tiles:**
  - `[1] ⚡ WHITE BURST`: Instant blinding strobe hit & fade
  - `[2] 💥 BASS DROP`: Volcanic gold & amber explosion
  - `[3] 🚨 RED ALERT`: Emergency pulse warning
  - `[4] 🐬 CYAN SHOCK`: Ultra-bright neon electric snap
  - `[5] 🟣 ULTRA VIOLET`: Deep psychedelic violet pop
  - `[6] 🟢 LASER LIME`: High-voltage punchy lime strike
  - `[7] 💛 CYBER GOLD`: Blazing golden radiance
  - `[8] 🌈 CHROMATIC`: Rapid 3-color hyper-speed glitch
- **Keyboard Hotkeys:** Music sunte waqt ya gaming ke beech number keys **1, 2, 3, 4, 5, 6, 7, 8** dabakar live DJ ki tarah lights flash karein!
- **Dual Trigger Modes:**
  - **Momentary Flash:** Key dabate hi flash aur instantly spring-back.
  - **Latch Hold:** Key dabane par light usi color par maintain rahegi.

---

### 3. 🌌 6 Exclusive Cinematic PC Effects (Live Studio Engine)
*100% Guaranteed mathematical accuracy—strip par exact wahi colors aate hain jo likhe hain:*
1. ⚡ **Neon Thunderstorm:** Dark moody navy-purple ambient ke upar achanak unpredictable double/triple blinding white lightning bolts!
2. 💻 **Matrix Digital Code Rain:** Cyber emerald green cascade jo digital glitch rhythm me pulse karti hai.
3. 💓 **Cardiac Heartbeat:** Real biological double-contraction ("thump... thump......") crimson pulse. Speed slider se heart-rate (BPM) control hota hai!
4. 🌋 **Lava Magma Flow:** Deep volcanic ruby, molten orange, aur liquid amber ke beech fluid bubbling.
5. 🎮 **Esports Overdrive:** High-adrenaline chroma wave (Cyan ↔ Pink ↔ Violet ↔ Lime) gaming setups ke liye.
6. 🌌 **Cosmic Supernova:** Deep space energy build-up, blinding white nova detonation, aur slow cooling shockwave.

---

### 4. 🎨 Custom DIY Light Show Sequencer (Visual Show Builder)
- **Timeline Color Steps:** Apne manpasand colors add karein (up to 8 steps).
- **Transition Style:** `🌊 Smooth Blend (Continuous Crossfade)` ya `⚡ Sharp Jump (Instant Hop)`.
- **Hold Duration:** 0.2s se 4.0s per step slider.
- **1-Click Presets:**
  - 🌴 *Miami Vice* (Cyan, Hot Pink, Violet, Yellow)
  - ☢️ *Toxic Neon* (Lime, Cyan, Deep Violet, Bright Green)
  - 🌇 *Sunset Gold* (Crimson, Molten Orange, Amber, Purple)
  - 💻 *Cyberpunk RGB* (Matrix Green, Deep Forest, Neon Mint)

---

### 5. 🛡️ Rock-Solid Backend Architecture (Zero-Lag Guaranteed)
- **Queue Dispatcher (`enqueueBleCommand`):** Dedicated BLE queue dispatcher jo rapid color drags ke waqt radio bandwidth exceed hone nahi deta.
- **Slider Deduplication:** High-speed dragging ke waqt packets drop ya lag hone ki jagah newest packet dynamically update hota hai.
- **Exact 20ms Radio Pacing:** BLE GATT connection crash nahi hota chahe aap kitni bhi fast mouse ghumayein.

---

## 🚀 Kaise Chalayein (Quick Start)

### Step 1: Launch
1. Folder me **`start.bat`** par double-click karein.
2. Local server `http://localhost:3000` par launch ho jayega aur browser open ho jayega.

### Step 2: Connect Light
1. Phone ka Bluetooth **OFF** rakhein taaki mobile app light ko hold na kare.
2. Web App me **"Connect Light"** click karein aur popup me **`MELK-OA10`** select karein.
3. Light connect hote hi status **Green (Connected)** ho jayega.

### Step 3: Enjoy Next-Gen Lighting!
- **Ambilight:** Monitor screen share karke movies ya games ke sath sync karein.
- **DJ Pad:** Keyboard keys **1-8** dabakar live drops enjoy karein.
- **Cinematic Shows:** Thunderstorm ya Heartbeat chala kar room ka ambiance transform karein.
