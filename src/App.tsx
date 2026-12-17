
import { useRef, useState } from 'react'
import './App.css'

function App() {
    const [surpriseOpen, setSurpriseOpen] = useState(false)
    const [welcomeOpen, setWelcomeOpen] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleMusic = async () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }
  }

  return (
  <>
    {welcomeOpen && (
      <div className="welcome-screen">
        <div className="welcome-content">
          <p className="eyebrow">THE KING'S BIRTHDAY 👑⚽</p>
          <div className="welcome-number-wrap">
            <span className="welcome-crown">👑</span>
            <div className="welcome-number">15</div>
            <svg className="messi-name" viewBox="0 0 180 60">
                <defs>
                    <path id="messi-curve" d="M 15 48 Q 90 0 165 48" />
                </defs>
                <text>
                    <textPath
                    href="#messi-curve"
                    startOffset="50%"
                    textAnchor="middle"
                    >
                        MESSI
                        </textPath>
                </text>
            </svg>
        <div className="messi-number">10</div>
            <span className="welcome-ball">⚽</span>
          </div>
          <h1>A KING IS BORN!</h1>
          <p>Happy birthday, ማርዬ. This little gift is just for you.</p>
          <button
            className="welcome-button"
            onClick={() => setWelcomeOpen(false)}
          >
            OPEN YOUR BIRTHDAY SURPRISE ❤️
          </button>
          <div className="welcome-football-details">
            <span>🇦🇷 ARGENTINA</span>
            <span>MESSI • 10</span>
            <span>⚽ THE GOAT</span>
          </div>
          <p className="welcome-footer">MADE WITH LOVE BY YOUR BIG SISTER ❤️</p>
        </div>
      </div>
    )}

    <main className="birthday-page">
      <audio ref={audioRef} src="/birthday-music.mp3" loop />

      <nav className="navbar">
        <div className="logo">BGT<span>.</span></div>
        <div className="nav-links">
            <a href="#about">ABOUT</a>
            <a href="#memories">MEMORIES</a>
            <a href="#letter">LETTER</a>
            <a href="#city">MAN CITY</a>
            <a href="#prayer">PRAYER</a>
        </div>
        <button className="music-button" onClick={toggleMusic}>
          {isPlaying ? 'Ⅱ PAUSE MUSIC' : '♫ PLAY MUSIC'}
        </button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"> TODAY IS ALL ABOUT YOU </p>

          <h1>
            HAPPY
            <br />
            BIRTHDAY
            <br />
            <span>ማርዬ.</span>
          </h1>

          <p className="hero-description">
            Fifteen years of laughter, unforgettable moments
            and being wonderfully, unapologetically YOU.
          </p>

          <a href="#about" className="hero-button">
            DISCOVER YOUR DAY <span>↗</span>
          </a>

          <p className="hero-note">DECEMBER 18 · BORN TO SHINE</p>
        </div>

        <div className="hero-visual">
          <div className="stadium-circle">
            <div className="circle-inner">
              <span className="big-number">15</span>
              <span className="years-label">YEARS OF GREATNESS</span>
              <span className="star">❤️</span>
            </div>
          </div>
          <div className="floating-ball">⚽</div>
          <div className="vertical-text">BIRUK TADELE WARIYO</div>
          <div className="visual-caption">OUR VERY OWN CHAMPION.</div>
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">01 / THE MAIN CHARACTER</p>
        <h2>Not just another birthday boy.</h2>
        <p>
          Some people walk into a room and change its atmosphere.
          You're one of those people, Biruk. Our laughter is louder,
          our days are brighter and life is simply more fun with you around.
        </p>
      </section>

      
<section className="gallery" id="memories">
  <div className="section-heading">
    <p className="eyebrow">OUR FAVORITE MOMENTS ❤️</p>
    <h2>Little moments,<br />big memories.</h2>
    <p>Too many beautiful memories to fit in just one picture.</p>
  </div>

  <div className="photo-group">
    <h3>That's ማርዬ ❤️</h3>
    <p>Our birthday boy, in all his moments.</p>
    <div className="photo-grid">
      {Array.from({ length: 9 }, (_, i) => (
        <img
          key={i}
          src={`/photos/Biruk/biruk (${i + 1}).jpg`}
          alt={`Biruk memory ${i + 1}`}
          loading="lazy"
        />
      ))}
    </div>
  </div>

  <div className="photo-group">
    <h3>Me & My ማርዬ 🥰</h3>
    <p>My favorite partner in jokes.</p>
    <div className="photo-grid">
      {Array.from({ length: 4 }, (_, i) => (
        <img
          key={i}
          src={`/photos/Me-and-Biruk/siblings (${i + 1}).jpg`}
          alt={`Our memory ${i + 1}`}
          loading="lazy"
        />
      ))}
    </div>
  </div>

  <div className="photo-group">
    <h3>The Three of Us ❤️</h3>
    <p>Three siblings, so many memories.</p>
    <div className="photo-grid">
      {Array.from({ length: 10 }, (_, i) => (
        <img
          key={i}
          src={`/photos/Three-of-Us/three-of-us (${i + 1}).jpg`}
          alt={`Three siblings memory ${i + 1}`}
          loading="lazy"
        />
      ))}
    </div>
  </div>
</section>

    

        <section className="letter" id="letter">
  <div className="letter-content">
    <p className="eyebrow">A LITTLE MESSAGE FROM YOUR BIG SISTER ❤️</p>
    <h2>To ማርዬ</h2>

    <div className="letter-paper">
      <p>
        From the day you came into our lives you brought so much happiness
        to our family.
      </p>

      <p>
        You make everyone laugh and honestly, I think you're the only person
        who truly understands my sense of humor. 😂 You don't just understand
        my jokes..... you go along with them!
      </p>

      <p>
        I hope you never lose that funny, playful side of you. Life is just
        more fun when you're around.
      </p>

      <p>
        My prayer is that God always guides you, protects you, keeps you
        healthy and happy and helps you achieve all the beautiful things
        you dream of.
      </p>

      <p>
        No matter how old you get, you'll always be my little brother.
        I love you so much!
      </p>

      <p className="letter-signature">
        Happy 15th birthday ማርዬ! ❤️
        <br />
        Your forever big sister.
      </p>
    </div>
  </div>
</section>

<section className="city-section" id="city">
  <div className="city-content">
    <p className="eyebrow">BLUE IS MORE THAN A COLOUR 💙</p>
    <h2>Once a Blue,<br />Always a Blue!</h2>
    <p>
      A special birthday shout-out to our Manchester City fan!
      May your birthday be as full of excitement as a City match day.
    </p>
    <div className="city-badge">MANCHESTER CITY 💙</div>
    <p className="city-small">Proudly celebrating our birthday champion!</p>
  </div>
</section>

<section className="surprise-section">
  <p className="eyebrow">ONE LAST THING ❤️</p>
  <h2>I have a little surprise for you!</h2>

  <button
    className="surprise-button"
    onClick={() => setSurpriseOpen(!surpriseOpen)}
  >
    {surpriseOpen ? 'CLOSE MY SURPRISE ❤️' : 'OPEN YOUR SURPRISE ❤️'}
  </button>

  {surpriseOpen && (
    <div className="surprise-message">
      <h3>ማርዬ ❤️</h3>
      <p>
        You are one of my favorite blessings in life.
        Never forget how much you are loved.
        I'm always cheering for you!
      </p>
      <p>HAPPY BIRTHDAY, MY LITTLE CHAMPION! 🎂</p>
    </div>
  )}
</section>

<section className="prayer-section" id="prayer">
  <div className="prayer-content">
    <p className="eyebrow">A PRAYER FOR YOUR NEW YEAR ❤️</p>

    <h2>May God always be with you.</h2>

    <p className="prayer-text">
      Dear God, please watch over Babiye my lil bro.
      Guide his steps, protect him wherever he goes,
      give him wisdom, strength and a happy heart.
      May he grow in faith, kindness and love.
      Let this new year bring him beautiful memories
      and many reasons to smile. Amen.
    </p>

    <div className="bible-verse">
      "እግዚአብሔር ይባርክህ፥ ይጠብቅህም፤ እግዚአብሔር ፊቱን ያብራልህ"
      <span>ኦሪት ዘኊልቊ 6:24-26</span>
    </div>

    <p className="prayer-ending">Always covered by God's love. ❤️</p>
  </div>
</section>

      <footer>
        <span>MADE WITH LOVE BY YOUR BIG SISTER ❤️</span>
        <span>BIRUK'S WORLD © 2026</span>
      </footer>
    </main>
    </>
  )
}

export default App
