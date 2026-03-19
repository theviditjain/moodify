# 🎵 Moodify

> Tell me how you feel. I'll find your music.

Moodify is an AI-powered music discovery app that generates personalized playlists based on your current mood. Just describe how you're feeling in plain English, and Moodify uses Claude AI to interpret your mood and Last.fm's database to curate the perfect playlist for you.

**🔗 Live Demo: [moodify-orpin-theta.vercel.app](https://moodify-orpin-theta.vercel.app)**

---

## ✨ Features

- 🧠 **AI Mood Interpretation** — Describe your mood in plain English, Claude AI understands it
- 🎵 **Real Music Recommendations** — Pulls real songs from Last.fm's 30M+ track database
- 📝 **AI Playlist Naming** — Claude generates a unique poetic name for every playlist
- 🎙️ **AI DJ Mode** — Elegant AI-written intro for every song like a luxury radio host
- 💿 **Spinning Vinyl Player** — Animated vinyl record that spins while browsing
- 🌈 **Mood-Reactive Gradients** — Background color shifts based on your detected mood
- ✨ **Gold Particle Effects** — Ambient floating particles for premium feel
- 📱 **Fully Responsive** — Works beautifully on all screen sizes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React + Vite | Frontend framework |
| Tailwind CSS | Styling |
| Framer Motion | Animations & transitions |
| Claude API (Anthropic) | AI mood interpretation + playlist naming + DJ intros |
| Last.fm API | Real music database & recommendations |
| Cormorant Garamond + Inter | Luxury typography |
| Vercel | Deployment |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Last.fm API key (free at [last.fm/api](https://www.last.fm/api))
- Anthropic API key (free at [console.anthropic.com](https://console.anthropic.com))

### Installation
```bash
# Clone the repository
git clone https://github.com/theviditjain/moodify.git

# Navigate to project
cd moodify

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### Environment Variables

Create a `.env` file in the root directory:
```env
VITE_LASTFM_API_KEY=your_lastfm_api_key_here
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

### Run Locally
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎯 How It Works
```
User types mood
"I'm feeling nostalgic and a little sad"
        ↓
Claude AI interprets mood
→ Detects: melancholic, nostalgic
→ Maps to: acoustic, indie, folk tags
        ↓
Last.fm API fetches real songs
→ Returns 15-20 matching tracks
→ Includes album art, artist info
        ↓
Claude AI generates playlist name
→ "Echoes of Yesterday"
        ↓
User selects a song
→ Spinning vinyl animates
→ Claude writes poetic DJ intro
→ Opens track on Last.fm
```

---

## 📁 Project Structure
```
moodify/
├── src/
│   ├── components/
│   │   ├── MoodInput.jsx      # Mood text input + AI processing
│   │   ├── Player.jsx         # Music player + DJ intros
│   │   └── Playlist.jsx       # Song list with animations
│   ├── App.jsx                # Main app + mood gradient logic
│   ├── index.css              # Global styles + luxury variables
│   └── main.jsx               # Entry point
├── .env.example               # Environment variables template
├── index.html                 # Fonts + meta tags
└── package.json
```

---

## 🔮 Roadmap

- [ ] In-app audio previews (Deezer API integration)
- [ ] Save favourite songs (localStorage)
- [ ] Share playlist via link
- [ ] Search for specific artists/songs
- [ ] 3D vinyl record (Three.js)
- [ ] GSAP scroll animations
- [ ] Lenis smooth scroll
- [ ] Mobile app (React Native)

---

## 👨‍💻 Author

**Vidit Jain**
- GitHub: [@theviditjain](https://github.com/theviditjain)
- Live App: [moodify-orpin-theta.vercel.app](https://moodify-orpin-theta.vercel.app)

---

## 📄 License

MIT License — feel free to use this project for learning and inspiration.

---

<p align="center">Built with ❤️ and AI</p>
```

---

After pasting, save it. Then in terminal:
```
git add .
git commit -m "add README"
git push origin main
