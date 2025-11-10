'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Book {
  id: number
  title: string
  author: string
  description: string
  genre: string[]
  rating: number
  year: number
  coverColor: string
  similarTo: string[]
  romanticTheme?: string
  giftWorthy?: boolean
}

const indonesianBooks: Book[] = [
  // Tere Liye Collection
  {
    id: 1,
    title: "Bumi",
    author: "Tere Liye",
    description: "A magical journey through parallel worlds, following a young girl who discovers she has extraordinary powers.",
    genre: ["Fantasy", "Adventure", "Young Adult"],
    rating: 4.8,
    year: 2014,
    coverColor: "bg-gradient-to-br from-blue-400 to-purple-600",
    similarTo: ["Harry Potter", "Narnia"],
    romanticTheme: "Destiny & True Love",
    giftWorthy: true
  },
  {
    id: 2,
    title: "Bulan",
    author: "Tere Liye",
    description: "The epic sequel to Bumi, continuing the adventure through mystical realms and ancient prophecies.",
    genre: ["Fantasy", "Adventure", "Young Adult"],
    rating: 4.9,
    year: 2015,
    coverColor: "bg-gradient-to-br from-purple-400 to-pink-600",
    similarTo: ["Bumi", "Harry Potter"],
    romanticTheme: "Eternal Love",
    giftWorthy: true
  },
  {
    id: 3,
    title: "Matahari",
    author: "Tere Liye",
    description: "The breathtaking finale of the trilogy, where all secrets are revealed and destinies fulfilled.",
    genre: ["Fantasy", "Adventure", "Young Adult"],
    rating: 4.9,
    year: 2016,
    coverColor: "bg-gradient-to-br from-yellow-400 to-orange-600",
    similarTo: ["Bulan", "Bumi"],
    romanticTheme: "Love's Triumph",
    giftWorthy: true
  },
  {
    id: 4,
    title: "Hujan",
    author: "Tere Liye",
    description: "A touching story about love, sacrifice, and the invisible threads that connect human hearts.",
    genre: ["Romance", "Drama", "Young Adult"],
    rating: 4.7,
    year: 2016,
    coverColor: "bg-gradient-to-br from-blue-500 to-teal-600",
    similarTo: ["The Fault in Our Stars"],
    romanticTheme: "Unconditional Love",
    giftWorthy: true
  },
  {
    id: 5,
    title: "Senja",
    author: "Tere Liye",
    description: "A prequel to Hujan, exploring the beautiful and painful journey of young love.",
    genre: ["Romance", "Drama", "Young Adult"],
    rating: 4.6,
    year: 2018,
    coverColor: "bg-gradient-to-br from-orange-400 to-red-600",
    similarTo: ["Hujan"],
    romanticTheme: "First Love",
    giftWorthy: true
  },
  {
    id: 6,
    title: "Ayat-Ayat Cinta",
    author: "Habiburrahman El Shirazy",
    description: "A beautiful love story that intertwines romance with spiritual journey and Islamic values.",
    genre: ["Romance", "Spiritual", "Drama"],
    rating: 4.8,
    year: 2004,
    coverColor: "bg-gradient-to-br from-rose-400 to-pink-600",
    similarTo: ["The Alchemist"],
    romanticTheme: "Spiritual Love",
    giftWorthy: true
  },
  {
    id: 7,
    title: "Ketika Cinta Bertasbih",
    author: "Habiburrahman El Shirazy",
    description: "A heartwarming tale of love that transcends boundaries and tests faith.",
    genre: ["Romance", "Spiritual", "Drama"],
    rating: 4.7,
    year: 2007,
    coverColor: "bg-gradient-to-br from-purple-400 to-rose-600",
    similarTo: ["Ayat-Ayat Cinta"],
    romanticTheme: "Divine Love",
    giftWorthy: true
  },
  {
    id: 8,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    description: "An inspiring true story of ten children fighting for their education in a poor village.",
    genre: ["Inspirational", "Drama", "Young Adult"],
    rating: 4.8,
    year: 2005,
    coverColor: "bg-gradient-to-br from-yellow-500 to-amber-600",
    similarTo: ["Freedom Writers", "Stand and Deliver"],
    romanticTheme: "Friendship Love",
    giftWorthy: true
  },
  {
    id: 9,
    title: "Sang Pemimpi",
    author: "Andrea Hirata",
    description: "A journey of dreams and aspirations that tests the bonds of friendship and love.",
    genre: ["Inspirational", "Drama", "Young Adult"],
    rating: 4.6,
    year: 2006,
    coverColor: "bg-gradient-to-br from-blue-500 to-purple-600",
    similarTo: ["Laskar Pelangi"],
    romanticTheme: "Dreams & Love",
    giftWorthy: true
  },
  {
    id: 10,
    title: "Supernova",
    author: "Dee Lestari",
    description: "A cosmic love story that blends science, philosophy, and romance in a unique narrative.",
    genre: ["Romance", "Science Fiction", "Literary Fiction"],
    rating: 4.6,
    year: 2001,
    coverColor: "bg-gradient-to-br from-indigo-500 to-purple-600",
    similarTo: ["The Time Traveler's Wife"],
    romanticTheme: "Cosmic Love",
    giftWorthy: true
  },
  {
    id: 11,
    title: "Perahu Kertas",
    author: "Dee Lestari",
    description: "A tender story of young love, dreams, and the journey of self-discovery.",
    genre: ["Romance", "Young Adult", "Drama"],
    rating: 4.5,
    year: 2009,
    coverColor: "bg-gradient-to-br from-cyan-500 to-blue-600",
    similarTo: ["The Fault in Our Stars"],
    romanticTheme: "Young Love",
    giftWorthy: true
  },
  {
    id: 12,
    title: "Cantik Itu Luka",
    author: "Eka Kurniawan",
    description: "A magical realist masterpiece weaving through Indonesian history and passionate love stories.",
    genre: ["Magical Realism", "Historical Fiction", "Romance"],
    rating: 4.4,
    year: 2002,
    coverColor: "bg-gradient-to-br from-indigo-500 to-purple-600",
    similarTo: ["One Hundred Years of Solitude"],
    romanticTheme: "Magical Love",
    giftWorthy: true
  },
  {
    id: 13,
    title: "Seperti Dendam, Rindu Harus Dibayar Tuntas",
    author: "Marlina",
    description: "A gripping tale of revenge and love set in the rich cultural backdrop of Indonesia.",
    genre: ["Romance", "Drama", "Thriller"],
    rating: 4.5,
    year: 2020,
    coverColor: "bg-gradient-to-br from-red-500 to-pink-600",
    similarTo: ["Gone Girl", "Hujan"],
    romanticTheme: "Passionate Love",
    giftWorthy: true
  },
  {
    id: 14,
    title: "Antologi Rasa",
    author: "Ika Natassa",
    description: "A sophisticated romance about love, friendship, and the complexities of modern relationships.",
    genre: ["Romance", "Contemporary Fiction"],
    rating: 4.2,
    year: 2011,
    coverColor: "bg-gradient-to-br from-teal-500 to-cyan-600",
    similarTo: ["Bridget Jones's Diary"],
    romanticTheme: "Modern Love",
    giftWorthy: true
  },
  {
    id: 15,
    title: "Dear Nathan",
    author: "Erisca Febriani",
    description: "A popular young adult romance about first love and high school drama.",
    genre: ["Young Adult", "Romance", "Contemporary"],
    rating: 4.1,
    year: 2016,
    coverColor: "bg-gradient-to-br from-pink-500 to-purple-600",
    similarTo: ["Twilight"],
    romanticTheme: "First Love",
    giftWorthy: true
  },
  {
    id: 16,
    title: "Milea: Suara dari Dilan",
    author: "Pidi Baiq",
    description: "The iconic love story of Dilan and Milea from Milea's perspective.",
    genre: ["Young Adult", "Romance", "Contemporary"],
    rating: 4.3,
    year: 2018,
    coverColor: "bg-gradient-to-br from-blue-500 to-teal-600",
    similarTo: ["The Fault in Our Stars"],
    romanticTheme: "Iconic Young Love",
    giftWorthy: true
  },
  {
    id: 17,
    title: "Dilan 1990",
    author: "Pidi Baiq",
    description: "The original story of the bad boy with a good heart who falls in love.",
    genre: ["Young Adult", "Romance", "Contemporary"],
    rating: 4.2,
    year: 2014,
    coverColor: "bg-gradient-to-br from-gray-600 to-blue-700",
    similarTo: ["Grease"],
    romanticTheme: "Bad Boy Love",
    giftWorthy: true
  },
  {
    id: 18,
    title: "Negeri 5 Menara",
    author: "Ahmad Fuadi",
    description: "A coming-of-age story with romance elements set in an Islamic boarding school.",
    genre: ["Young Adult", "Romance", "Inspirational"],
    rating: 4.4,
    year: 2009,
    coverColor: "bg-gradient-to-br from-amber-600 to-orange-700",
    similarTo: ["Dead Poets Society"],
    romanticTheme: "School Love",
    giftWorthy: true
  },
  {
    id: 19,
    title: "Saman",
    author: "Ayu Utami",
    description: "A groundbreaking novel that explores love, spirituality, and female empowerment.",
    genre: ["Literary Fiction", "Romance", "Feminist Fiction"],
    rating: 4.2,
    year: 1998,
    coverColor: "bg-gradient-to-br from-purple-600 to-indigo-700",
    similarTo: ["The Color Purple"],
    romanticTheme: "Spiritual Love",
    giftWorthy: true
  },
  {
    id: 20,
    title: "Marmut Merah Jambu",
    author: "Raditya Dika",
    description: "A humorous take on young love and the awkward moments of teenage romance.",
    genre: ["Young Adult", "Romance", "Comedy"],
    rating: 3.9,
    year: 2010,
    coverColor: "bg-gradient-to-br from-pink-400 to-red-500",
    similarTo: ["The Diary of a Wimpy Kid"],
    romanticTheme: "Teenage Love",
    giftWorthy: false
  }
]

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("")
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sparkles, setSparkles] = useState<Array<{id: number, left: number, animationDelay: number}>>([])
  const router = useRouter()

  const genres = Array.from(new Set(indonesianBooks.flatMap(book => book.genre)))

  useEffect(() => {
    // Generate random sparkles
    const newSparkles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDelay: Math.random() * 6
    }))
    setSparkles(newSparkles)
  }, [])

  const handleSearch = () => {
    setLoading(true)
    setTimeout(() => {
      let filtered = indonesianBooks

      if (searchTerm) {
        filtered = filtered.filter(book => 
          book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }

      if (selectedGenre) {
        filtered = filtered.filter(book => book.genre.includes(selectedGenre))
      }

      setFilteredBooks(filtered)
      setShowResults(true)
      setLoading(false)
    }, 1000)
  }

  const getRecommendations = () => {
    setLoading(true)
    setTimeout(() => {
      const randomBooks = indonesianBooks.sort(() => 0.5 - Math.random()).slice(0, 6)
      setFilteredBooks(randomBooks)
      setShowResults(true)
      setLoading(false)
    }, 1000)
  }

  const getTopRated = () => {
    setLoading(true)
    setTimeout(() => {
      const topBooks = indonesianBooks.filter(book => book.rating >= 4.5).slice(0, 8)
      setFilteredBooks(topBooks)
      setShowResults(true)
      setLoading(false)
    }, 1000)
  }

  const getRomanceBooks = () => {
    setLoading(true)
    setTimeout(() => {
      const romanceBooks = indonesianBooks.filter(book => 
        book.genre.includes("Romance") || book.romanticTheme
      ).slice(0, 8)
      setFilteredBooks(romanceBooks)
      setShowResults(true)
      setLoading(false)
    }, 1000)
  }

  const getFantasyBooks = () => {
    setLoading(true)
    setTimeout(() => {
      const fantasyBooks = indonesianBooks.filter(book => 
        book.genre.includes("Fantasy") || book.genre.includes("Magical Realism")
      ).slice(0, 8)
      setFilteredBooks(fantasyBooks)
      setShowResults(true)
      setLoading(false)
    }, 1000)
  }

  const handleBookClick = (book: Book) => {
    router.push(`/book/${book.id}`)
  }

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    const stars = []

    for (let i = 0; i < fullStars; i++) {
      stars.push("⭐")
    }
    if (hasHalfStar) {
      stars.push("✨")
    }

    return stars.join("")
  }

  return (
    <div>
      {/* Floating sparkles */}
      <div className="sparkles">
        {sparkles.map(sparkle => (
          <div
            key={sparkle.id}
            className="sparkle-particle"
            style={{
              left: `${sparkle.left}%`,
              animationDelay: `${sparkle.animationDelay}s`
            }}
          />
        ))}
      </div>
      
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1 className="main-title">
            <span className="sparkle">✨</span>
            Magical Book Finder
            <span className="sparkle">✨</span>
          </h1>
          <p className="subtitle">Discover your next enchanting read</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">
        {/* Search Section */}
        <section className="search-section">
          <div className="search-card">
            <h2 className="section-title">
              <span className="icon">🔍</span>
              Find Your Perfect Book
            </h2>
            
            <div className="search-container">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="search-input" 
                placeholder="Search by title, author, or genre..."
              />
              <button onClick={handleSearch} className="btn btn-primary">Search</button>
            </div>

            <div className="genre-filter">
              <label className="filter-label">Filter by Genre:</label>
              <select 
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="genre-select"
              >
                <option value="">All Genres</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Recommendation Section */}
        <section className="recommendation-section">
          <div className="recommendation-card">
            <h2 className="section-title">
              <span className="icon">💝</span>
              Get Personalized Recommendations
            </h2>
            
            <div className="quick-buttons">
              <button onClick={getRecommendations} className="btn btn-small">
                🎲 Surprise Me
              </button>
              <button onClick={getTopRated} className="btn btn-small">
                ⭐ Top Rated
              </button>
              <button onClick={getRomanceBooks} className="btn btn-small">
                💕 Romance
              </button>
              <button onClick={getFantasyBooks} className="btn btn-small">
                🧚 Fantasy
              </button>
            </div>
          </div>
        </section>

        {/* Loading Spinner */}
        {loading && (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Finding magical books...</p>
          </div>
        )}

        {/* Results Section */}
        {showResults && !loading && (
          <section className="results-section">
            <h2 className="section-title">
              <span className="icon">📚</span>
              Results ({filteredBooks.length} books found)
            </h2>
            <div className="book-grid">
              {filteredBooks.map(book => (
                <div key={book.id} className="book-card" onClick={() => handleBookClick(book)}>
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-author">by {book.author}</p>
                  <div className="book-genre">{book.genre[0]}</div>
                  <div className="book-rating">
                    {book.rating}
                    <span className="stars">{renderStars(book.rating)}</span>
                  </div>
                  <p className="book-summary">{book.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Made with 💖 for someone special</p>
      </footer>
    </div>
  )
}