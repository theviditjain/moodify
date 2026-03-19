import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ANTHROPIC_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

async function getDJIntro(song, mood) {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 100,
        messages: [{
          role: 'user',
          content: `You are an elegant, poetic AI DJ for a luxury music app. Write one beautiful sentence introducing this song:
          Song: "${song.name}" by ${song.artist}
          User's mood: "${mood}"
          Be poetic, sophisticated, and evocative. Max 20 words.`
        }]
      })
    })
    const data = await response.json()
    return data.content[0].text.trim()
  } catch (err) {
    return `${song.name} — a perfect match for your soul right now.`
  }
}

export default function Player({ currentSong, playlist, setCurrentSong, mood }) {
  const [djIntro, setDjIntro] = useState('')
  const [loadingIntro, setLoadingIntro] = useState(false)

  useEffect(() => {
    if (!currentSong) return
    setLoadingIntro(true)
    setDjIntro('')
    getDJIntro(currentSong, mood).then(intro => {
      setDjIntro(intro)
      setLoadingIntro(false)
    })
  }, [currentSong])

  function playNext() {
    if (!playlist.length || !currentSong) return
    const idx = playlist.findIndex(s => s.id === currentSong.id)
    setCurrentSong(playlist[(idx + 1) % playlist.length])
  }

  function playPrev() {
    if (!playlist.length || !currentSong) return
    const idx = playlist.findIndex(s => s.id === currentSong.id)
    setCurrentSong(playlist[(idx - 1 + playlist.length) % playlist.length])
  }

  if (!currentSong) {
    return (
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201, 168, 76, 0.1)',
        borderRadius: '20px',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              border: '1px solid rgba(201, 168, 76, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              fontSize: '1.5rem',
            }}
          >
            ♪
          </motion.div>
          <p style={{
            color: 'rgba(201, 168, 76, 0.4)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontFamily: 'Inter, sans-serif',
          }}>
            Select a song to begin
          </p>
        </div>
      </div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentSong.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(201, 168, 76, 0.2)',
          borderRadius: '20px',
          overflow: 'hidden',
          backdropFilter: 'blur(20px)',
          position: 'relative',
        }}
      >
        {/* Corner accents */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', width: '16px', height: '16px', borderTop: '1px solid #C9A84C', borderLeft: '1px solid #C9A84C' }} />
        <div style={{ position: 'absolute', top: '12px', right: '12px', width: '16px', height: '16px', borderTop: '1px solid #C9A84C', borderRight: '1px solid #C9A84C' }} />
        <div style={{ position: 'absolute', bottom: '12px', left: '12px', width: '16px', height: '16px', borderBottom: '1px solid #C9A84C', borderLeft: '1px solid #C9A84C' }} />
        <div style={{ position: 'absolute', bottom: '12px', right: '12px', width: '16px', height: '16px', borderBottom: '1px solid #C9A84C', borderRight: '1px solid #C9A84C' }} />

        <div style={{ padding: '48px 40px' }}>

          {/* Album Art */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(201, 168, 76, 0.3)',
                boxShadow: '0 0 60px rgba(201, 168, 76, 0.15), 0 0 120px rgba(201, 168, 76, 0.05)',
                position: 'relative',
              }}
            >
              {currentSong.image ? (
                <img
                  src={currentSong.image}
                  alt={currentSong.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'radial-gradient(circle, #2A1A0A 0%, #080808 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  color: '#C9A84C',
                }}>
                  ♪
                </div>
              )}

              {/* Vinyl center dot */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: '#080808',
                border: '2px solid rgba(201, 168, 76, 0.5)',
              }} />
            </motion.div>
          </div>

          {/* Song Info */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <p style={{
              color: '#C9A84C',
              fontSize: '0.6rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontFamily: 'Inter, sans-serif',
              marginBottom: '8px',
            }}>
              Now Playing
            </p>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '2rem',
              fontWeight: 400,
              color: 'white',
              marginBottom: '6px',
              lineHeight: 1.2,
            }}>
              {currentSong.name}
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: '0.85rem',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              letterSpacing: '0.05em',
            }}>
              {currentSong.artist}
            </p>
          </div>

          {/* Gold divider */}
          <div style={{
            width: '40px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
            margin: '0 auto 24px',
          }} />

          {/* DJ Intro */}
          <div style={{
            background: 'rgba(201, 168, 76, 0.04)',
            border: '1px solid rgba(201, 168, 76, 0.1)',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '32px',
            minHeight: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {loadingIntro ? (
              <motion.div
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{
                  color: '#C9A84C',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                ✦ composing...
              </motion.div>
            ) : (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: '0.85rem',
                  fontFamily: 'Cormorant Garamond, serif',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  lineHeight: 1.6,
                }}
              >
                "{djIntro}"
              </motion.p>
            )}
          </div>

          {/* Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            marginBottom: '32px',
          }}>
            {/* Prev */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={playPrev}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'rgba(201, 168, 76, 0.08)',
                border: '1px solid rgba(201, 168, 76, 0.2)',
                color: '#C9A84C',
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ⏮
            </motion.button>

            {/* Play — opens Last.fm */}
            <motion.a
              href={currentSong.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #C9A84C, #E8C97A)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                boxShadow: '0 0 30px rgba(201, 168, 76, 0.4)',
                textDecoration: 'none',
              }}
            >
              ▶
            </motion.a>

            {/* Next */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={playNext}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'rgba(201, 168, 76, 0.08)',
                border: '1px solid rgba(201, 168, 76, 0.2)',
                color: '#C9A84C',
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ⏭
            </motion.button>
          </div>

          {/* Equalizer */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            gap: '3px',
            height: '24px',
          }}>
            {[1,2,3,4,5,6,7,8,9].map(i => (
              <motion.div
                key={i}
                animate={{
                  height: [`${15 + Math.random() * 10}px`, `${5 + Math.random() * 20}px`, `${15 + Math.random() * 10}px`]
                }}
                transition={{
                  duration: 0.6 + Math.random() * 0.6,
                  repeat: Infinity,
                  delay: i * 0.08,
                }}
                style={{
                  width: '2px',
                  background: `rgba(201, 168, 76, ${0.3 + Math.random() * 0.4})`,
                  borderRadius: '1px',
                }}
              />
            ))}
          </div>

          {/* Last.fm note */}
          <p style={{
            textAlign: 'center',
            color: 'rgba(255,255,255,0.15)',
            fontSize: '0.65rem',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.1em',
            marginTop: '16px',
          }}>
            ▶ Opens on Last.fm
          </p>

        </div>
      </motion.div>
    </AnimatePresence>
  )
}