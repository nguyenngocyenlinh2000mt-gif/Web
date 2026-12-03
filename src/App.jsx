import { useEffect, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const THEMES = [
  {
    id: 'aurora',
    label: 'Aurora',
    swatch: 'linear-gradient(135deg, #3b0764, #38bdf8)',
  },
  {
    id: 'sunset',
    label: 'Hoàng hôn',
    swatch: 'linear-gradient(135deg, #b8336a, #fbbf24)',
  },
  {
    id: 'ocean',
    label: 'Đại dương',
    swatch: 'linear-gradient(135deg, #0b4f6c, #2dd4bf)',
  },
  {
    id: 'pastel',
    label: 'Pastel',
    swatch: 'linear-gradient(135deg, #c7d2fe, #fbcfe8)',
  },
]

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('aurora')
  const [isPopping, setIsPopping] = useState(false)
  const [sparkles, setSparkles] = useState([])
  const sparkIdRef = useRef(0)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const handleCountClick = () => {
    setCount((prev) => prev + 1)
    setIsPopping(false)
    requestAnimationFrame(() => setIsPopping(true))

    const id = ++sparkIdRef.current
    const dx = Math.round((Math.random() - 0.5) * 70)
    setSparkles((prev) => [...prev, { id, dx }])

    setTimeout(() => {
      setSparkles((prev) => prev.filter((item) => item.id !== id))
    }, 750)
  }

  return (
    <>
      <div className="theme-bar" role="group" aria-label="Chọn màu nền">
        <span className="theme-label">Màu nền:</span>
        {THEMES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`theme-btn ${theme === item.id ? 'active' : ''}`}
            onClick={() => setTheme(item.id)}
            aria-pressed={theme === item.id}
          >
            <span
              className="theme-dot"
              style={{ background: item.swatch }}
              aria-hidden="true"
            />
            {item.label}
          </button>
        ))}
      </div>

      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <div className="counter-wrap">
          <button
            type="button"
            className={`counter ${isPopping ? 'pop' : ''}`}
            onClick={handleCountClick}
            onAnimationEnd={() => setIsPopping(false)}
          >
            Count is {count}
          </button>
          {sparkles.map((spark) => (
            <span
              key={spark.id}
              className="sparkle"
              style={{ '--dx': `${spark.dx}px` }}
              aria-hidden="true"
            >
              +1 ✨
            </span>
          ))}
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Hãy đến với ITC</h2>
          <p>V</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a
                href="https://github.com/vitejs/vite"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a
                href="https://x.com/vite_js"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a
                href="https://bsky.app/profile/vite.dev"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
