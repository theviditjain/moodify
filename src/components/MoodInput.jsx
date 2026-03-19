import { motion } from 'framer-motion'

const LASTFM_KEY = import.meta.env.VITE_LASTFM_API_KEY
const ANTHROPIC_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

const moodToTags = {
  happy: ['happy', 'feel-good', 'upbeat', 'pop'],
  sad: ['sad', 'melancholy', 'heartbreak', 'acoustic'],
  angry: ['metal', 'rock', 'aggressive', 'intense'],
  relaxed: ['chill', 'ambient', 'lofi', 'peaceful'],
  romantic: ['love', 'romantic', 'soul', 'rnb'],
  energetic: ['workout', 'energy', 'dance', 'edm'],
  nostalgic: ['nostalgic', 'classic', 'throwback', 'oldies'],
  focused: ['focus', 'study', 'instrumental', 'concentration'],
}

async function getPlaylistNameFromClaude(mood) {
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
          content: `Generate ONE creative, poetic playlist name for someone feeling: "${mood}". 
          Just the name, nothing else. Make it beautiful and evocative. Max 5 words.`
        }]
      })
    })
    const data = await response.json()
    return data.content[0].text.trim()
  } catch (err) {
    return 'Your Mood Playlist'
  }
}

async function getMoodTags(mood) {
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
          content: `Given the mood: "${mood}", return exactly 3 music genre/mood tags from Last.fm that would match.
          Return ONLY a JSON array of strings like: ["tag1", "tag2", "tag3"]
          No explanation, just the JSON array.`
        }]
      })
    })
    const data = await response.json()
    const text = data.content[0].text.trim()
    const parsed = JSON.parse(text)
    return parsed
  } catch (err) {
    const lower = mood.toLowerCase()
    for (const [key, tags] of Object.entries(moodToTags)) {
      if (lower.includes(key)) return tags.slice(0, 3)
    }
    return ['pop', 'indie', 'chill']
  }
}

async function fetchSongsByTag(tag) {
  const url = `https://ws.audioscrobbler.com/2.0/?method=tag.gettoptracks&tag=${encodeURIComponent(tag)}&api_key=${LASTFM_KEY}&format=json&limit=8`
  const res = await fetch(url)
  const data = await res.json()
  return data?.tracks?.track || []
}

const suggestions = [
  { label: 'Happy & energetic', icon: '☀️' },
  { label: 'Sad & reflective', icon: '🌧️' },
  { label: 'Focused & calm', icon: '🎯' },
  { label: 'Romantic evening', icon: '🕯️' },
  { label: 'Workout mode', icon: '⚡' },
  { label: 'Late night vibes', icon: '🌙' },
]

export default function MoodInput({ mood, setMood, setPlaylist, setPlaylistName, setLoading, loading }) {

  async function handleGenerate() {
    if (!mood.trim()) return
    setLoading(true)
    setPlaylist([])
    setPlaylistName('')

    try {
      const [name, tags] = await Promise.all([
        getPlaylistNameFromClaude(mood),
        getMoodTags(mood)
      ])

      setPlaylistName(name)

      const songArrays = await Promise.all(tags.map(tag => fetchSongsByTag(tag)))
      const allSongs = songArrays.flat()
      const seen = new Set()
      const unique = allSongs.filter(song => {
        const key = `${song.name}-${song.artist?.name}`
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })

      const formatted = unique.slice(0, 15).map((song, i) => ({
        id: i,
        name: song.name,
        artist: song.artist?.name || 'Unknown Artist',
        image: song.image?.[2]?.['#text'] || '',
        url: song.url || '',
        duration: song.duration || 0,
      }))

      setPlaylist(formatted)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">

      {/* Input Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(201, 168, 76, 0.2)',
          borderRadius: '24px',
          padding: '32px',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Corner accents */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l" style={{ borderColor: '#C9A84C' }} />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r" style={{ borderColor: '#C9A84C' }} />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l" style={{ borderColor: '#C9A84C' }} />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r" style={{ borderColor: '#C9A84C' }} />

        <label
          className="block text-xs uppercase tracking-widest mb-4"
          style={{ color: '#C9A84C', fontFamily: 'Inter, sans-serif' }}
        >
          Current Mood
        </label>

        <div className="flex gap-4">
          <input
            type="text"
            value={mood}
            onChange={e => setMood(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleGenerate()}
            placeholder="I'm feeling nostalgic and a little melancholic..."
            className="flex-1 bg-transparent text-white placeholder-gray-600 focus:outline-none text-lg"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontWeight: 300,
              fontSize: '1.25rem',
              borderBottom: '1px solid rgba(201, 168, 76, 0.3)',
              paddingBottom: '8px',
            }}
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerate}
            disabled={loading || !mood.trim()}
            style={{
              background: loading ? 'rgba(201,168,76,0.3)' : 'linear-gradient(135deg, #C9A84C, #E8C97A)',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 28px',
              color: '#080808',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '0.85rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: loading ? 'not-allowed' : 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {loading ? '✦ Finding...' : '✦ Generate'}
          </motion.button>
        </div>

        {/* Suggestions */}
        <div className="flex flex-wrap gap-2 mt-6">
          {suggestions.map(s => (
            <motion.button
              key={s.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMood(s.label)}
              style={{
                background: 'rgba(201, 168, 76, 0.05)',
                border: '1px solid rgba(201, 168, 76, 0.2)',
                borderRadius: '100px',
                padding: '6px 16px',
                color: '#9CA3AF',
                fontSize: '0.75rem',
                fontFamily: 'Inter, sans-serif',
                cursor: 'pointer',
                letterSpacing: '0.05em',
              }}
            >
              {s.icon} {s.label}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}