import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MoodInput from './components/MoodInput'
import Playlist from './components/Playlist'
import Player from './components/Player'

const moodGradients = {
  happy: 'from-amber-900 via-yellow-900 to-black',
  sad: 'from-slate-900 via-blue-950 to-black',
  angry: 'from-red-950 via-rose-900 to-black',
  relaxed: 'from-emerald-950 via-teal-900 to-black',
  romantic: 'from-rose-950 via-pink-900 to-black',
  energetic: 'from-orange-950 via-amber-900 to-black',
  nostalgic: 'from-purple-950 via-violet-900 to-black',
  focused: 'from-cyan-950 via-slate-900 to-black',
  default: 'from-stone-950 via-neutral-900 to-black',
}

function getGradient(mood) {
  if (!mood) return moodGradients.default
  const lower = mood.toLowerCase()
  for (const [key, val] of Object.entries(moodGradients)) {
    if (lower.includes(key)) return val
  }
  return moodGradients.default
}

export default function App() {
  const [playlist, setPlaylist] = useState([])
  const [currentSong, setCurrentSong] = useState(null)
  const [playlistName, setPlaylistName] = useState('')
  const [loading, setLoading] = useState(false)
  const [mood, setMood] = useState('')
  const [gradient, setGradient] = useState(moodGradients.default)

  useEffect(() => {
    setGradient(getGradient(mood))
  }, [mood])

  return (
    <motion.div
      className={`min-h-screen bg-gradient-to-br ${gradient} transition-all duration-1000`}
    >

      {/* Noise texture overlay */}
      <div className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Gold particle dots */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full"
            style={{
              background: '#C9A84C',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
              y: [0, -30, -60],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 max-w-7xl">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20"
        >
          {/* Eyebrow text */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-xs uppercase tracking-widest mb-6"
            style={{ color: '#C9A84C' }}
          >
            AI — Powered Music
          </motion.p>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-8xl md:text-9xl font-light mb-4"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              background: 'linear-gradient(135deg, #ffffff 0%, #C9A84C 50%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: 1,
            }}
          >
            Moodify
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-gray-400 text-lg font-light mt-6 tracking-wide"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Tell me how you feel. I'll find your music.
          </motion.p>

          {/* Gold divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="w-24 h-px mx-auto mt-8"
            style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }}
          />
        </motion.div>

        {/* Mood Input */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <MoodInput
            mood={mood}
            setMood={setMood}
            setPlaylist={setPlaylist}
            setPlaylistName={setPlaylistName}
            setLoading={setLoading}
            loading={loading}
          />
        </motion.div>

        {/* Playlist Name */}
        <AnimatePresence>
          {playlistName && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center my-12"
            >
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#C9A84C' }}>
                Your Playlist
              </p>
              <h2
                className="text-4xl font-light"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  color: 'white',
                }}
              >
                {playlistName}
              </h2>
              <div className="w-16 h-px mx-auto mt-4" style={{ background: '#C9A84C' }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <AnimatePresence>
          {(playlist.length > 0 || loading) && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6"
            >
              <div className="lg:col-span-2">
                <Playlist
                  playlist={playlist}
                  currentSong={currentSong}
                  setCurrentSong={setCurrentSong}
                  loading={loading}
                />
              </div>
              <div className="lg:col-span-3">
                <Player
                  currentSong={currentSong}
                  playlist={playlist}
                  setCurrentSong={setCurrentSong}
                  mood={mood}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-24 pb-8"
        >
          <p className="text-xs tracking-widest uppercase" style={{ color: '#C9A84C', opacity: 0.5 }}>
            Moodify © 2026 — Music for your soul
          </p>
        </motion.div>

      </div>
    </motion.div>
  )
}