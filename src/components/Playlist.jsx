import { motion, AnimatePresence } from 'framer-motion'

export default function Playlist({ playlist, currentSong, setCurrentSong, loading }) {

  if (loading) {
    return (
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201, 168, 76, 0.15)',
        borderRadius: '20px',
        padding: '24px',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{ textAlign: 'center' }}>
          {[1,2,3,4,5].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
              style={{
                height: '48px',
                background: 'rgba(201, 168, 76, 0.08)',
                borderRadius: '12px',
                marginBottom: '8px',
              }}
            />
          ))}
          <p style={{
            color: '#C9A84C',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: '16px',
            fontFamily: 'Inter, sans-serif',
          }}>
            Curating your playlist...
          </p>
        </div>
      </div>
    )
  }

  if (playlist.length === 0) {
    return (
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201, 168, 76, 0.1)',
        borderRadius: '20px',
        padding: '24px',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{ textAlign: 'center' }}>
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              fontSize: '2rem',
              marginBottom: '12px',
            }}
          >
            ♪
          </motion.div>
          <p style={{
            color: 'rgba(201, 168, 76, 0.4)',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontFamily: 'Inter, sans-serif',
          }}>
            Your playlist will appear here
          </p>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(201, 168, 76, 0.15)',
      borderRadius: '20px',
      overflow: 'hidden',
      backdropFilter: 'blur(20px)',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '1px solid rgba(201, 168, 76, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <p style={{
          color: '#C9A84C',
          fontSize: '0.65rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          fontFamily: 'Inter, sans-serif',
        }}>
          Tracks
        </p>
        <p style={{
          color: 'rgba(255,255,255,0.2)',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          fontFamily: 'Inter, sans-serif',
        }}>
          {playlist.length} songs
        </p>
      </div>

      {/* Songs */}
      <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
        <AnimatePresence>
          {playlist.map((song, index) => (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              onClick={() => setCurrentSong(song)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '14px 24px',
                cursor: 'pointer',
                borderLeft: currentSong?.id === song.id
                  ? '2px solid #C9A84C'
                  : '2px solid transparent',
                background: currentSong?.id === song.id
                  ? 'rgba(201, 168, 76, 0.06)'
                  : 'transparent',
                transition: 'all 0.2s ease',
              }}
              whileHover={{
                background: 'rgba(201, 168, 76, 0.04)',
              }}
            >
              {/* Index or playing indicator */}
              <div style={{
                width: '20px',
                textAlign: 'center',
                flexShrink: 0,
              }}>
                {currentSong?.id === song.id ? (
                  <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end', height: '14px' }}>
                    {[1,2,3].map(i => (
                      <motion.div
                        key={i}
                        animate={{ height: ['40%', '100%', '40%'] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                        style={{
                          width: '2px',
                          background: '#C9A84C',
                          borderRadius: '1px',
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <span style={{
                    color: 'rgba(255,255,255,0.2)',
                    fontSize: '0.7rem',
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    {index + 1}
                  </span>
                )}
              </div>

              {/* Album art */}
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                overflow: 'hidden',
                flexShrink: 0,
                background: 'rgba(201, 168, 76, 0.1)',
              }}>
                {song.image ? (
                  <img src={song.image} alt={song.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#C9A84C',
                    fontSize: '1rem',
                  }}>♪</div>
                )}
              </div>

              {/* Song info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  color: currentSong?.id === song.id ? '#C9A84C' : 'white',
                  fontSize: '0.85rem',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {song.name}
                </p>
                <p style={{
                  color: 'rgba(255,255,255,0.35)',
                  fontSize: '0.72rem',
                  fontFamily: 'Inter, sans-serif',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  marginTop: '2px',
                }}>
                  {song.artist}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}