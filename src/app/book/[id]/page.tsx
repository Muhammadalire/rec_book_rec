'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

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
  {
    id: 1,
    title: "Bumi",
    author: "Tere Liye",
    description: "A magical journey through parallel worlds, following a young girl who discovers she has extraordinary powers. This captivating story weaves together elements of fantasy, adventure, and coming-of-age themes as the protagonist navigates through different dimensions while discovering her true destiny.",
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
    description: "The epic sequel to Bumi, continuing the adventure through mystical realms and ancient prophecies. As the stakes get higher and the challenges more dangerous, our heroes must unite to face an ancient evil that threatens both their world and ours.",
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
    description: "The breathtaking finale of the trilogy, where all secrets are revealed and destinies fulfilled. The culmination of an epic journey that tests the bonds of friendship, love, and sacrifice as the final battle between good and evil approaches.",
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
    description: "A touching story about love, sacrifice, and the invisible threads that connect human hearts. Set against the backdrop of a small town, this emotional narrative explores the complexities of relationships and the power of unconditional love.",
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
    description: "A prequel to Hujan, exploring the beautiful and painful journey of young love. This nostalgic look back at teenage romance captures the innocence and intensity of first love, set against the golden hues of sunset.",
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
    description: "A beautiful love story that intertwines romance with spiritual journey and Islamic values. Following the life of an Indonesian student in Egypt, this novel explores the challenges of maintaining faith and love in a foreign land.",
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
    description: "A heartwarming tale of love that transcends boundaries and tests faith. This sequel continues the journey of spiritual love, exploring how devotion and romance can beautifully coexist in modern life.",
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
    description: "An inspiring true story of ten children fighting for their education in a poor village. Based on the author's own childhood, this heartwarming tale celebrates the power of education, friendship, and dreams against all odds.",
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
    description: "A journey of dreams and aspirations that tests the bonds of friendship and love. Following the characters from Laskar Pelangi into their teenage years, this story explores the pursuit of dreams and the sacrifices required to achieve them.",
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
    description: "A cosmic love story that blends science, philosophy, and romance in a unique narrative. This intellectually stimulating novel explores the intersection of love and quantum physics, creating a truly unconventional romance.",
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
    description: "A tender story of young love, dreams, and the journey of self-discovery. Set against the backdrop of university life, this novel captures the uncertainty and excitement of young adulthood and first serious relationships.",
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
    description: "A magical realist masterpiece weaving through Indonesian history and passionate love stories. This ambitious novel spans generations, blending folklore, history, and intimate human stories into a rich tapestry of Indonesian culture.",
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
    description: "A gripping tale of revenge and love set in the rich cultural backdrop of Indonesia. This intense psychological thriller explores the fine line between love and hate, and how past traumas shape present relationships.",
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
    description: "A sophisticated romance about love, friendship, and the complexities of modern relationships. Set in Jakarta's corporate world, this novel explores how professional ambitions and personal desires collide in contemporary Indonesia.",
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
    description: "A popular young adult romance about first love and high school drama. This sweet story captures the intensity and innocence of teenage romance, complete with all the emotional ups and downs of first love.",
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
    description: "The iconic love story of Dilan and Milea from Milea's perspective. This retelling offers fresh insights into one of Indonesia's most beloved young adult romances, revealing the inner thoughts and feelings of the female protagonist.",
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
    description: "The original story of the bad boy with a good heart who falls in love. Set in 1990s Bandung, this nostalgic romance captures the essence of young love in a simpler time, complete with witty banter and heartfelt moments.",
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
    description: "A coming-of-age story with romance elements set in an Islamic boarding school. This inspiring tale follows a group of students as they navigate friendship, first love, and their spiritual journey in a traditional pesantren.",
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
    description: "A groundbreaking novel that explores love, spirituality, and female empowerment. This controversial and influential novel challenged traditional norms and opened new possibilities for Indonesian literature.",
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
    description: "A humorous take on young love and the awkward moments of teenage romance. This comedic novel offers a lighthearted look at the embarrassing and hilarious moments that come with first crushes and teenage relationships.",
    genre: ["Young Adult", "Romance", "Comedy"],
    rating: 3.9,
    year: 2010,
    coverColor: "bg-gradient-to-br from-pink-400 to-red-500",
    similarTo: ["The Diary of a Wimpy Kid"],
    romanticTheme: "Teenage Love",
    giftWorthy: false
  }
]

export default function BookDetail({ params }: { params: { id: string } }) {
  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)
  const [sparkles, setSparkles] = useState<Array<{id: number, left: number, animationDelay: number}>>([])
  const router = useRouter()

  useEffect(() => {
    // Generate random sparkles
    const newSparkles = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDelay: Math.random() * 6
    }))
    setSparkles(newSparkles)

    // Find the book
    const foundBook = indonesianBooks.find(b => b.id === parseInt(params.id))
    setTimeout(() => {
      setBook(foundBook || null)
      setLoading(false)
    }, 500)
  }, [params.id])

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

  const getSimilarBooks = () => {
    if (!book) return []
    return indonesianBooks.filter(b => 
      b.id !== book.id && (
        b.author === book.author ||
        b.genre.some(g => book.genre.includes(g)) ||
        b.romanticTheme === book.romanticTheme
      )
    ).slice(0, 3)
  }

  if (loading) {
    return (
      <div>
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
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading book details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!book) {
    return (
      <div>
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
        <div className="container">
          <div className="text-center" style={{ padding: '100px 0' }}>
            <h1 style={{ fontSize: '2rem', color: 'var(--navy)', marginBottom: '20px' }}>Book not found</h1>
            <Link href="/" className="btn btn-primary">Back to Home</Link>
          </div>
        </div>
      </div>
    )
  }

  const similarBooks = getSimilarBooks()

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

      <div className="container">
        <Link href="/" className="back-btn">
          ← Back to Books
        </Link>

        <div className="book-detail-container">
          <div className="book-detail-header">
            <div className={`book-cover ${book.coverColor}`}>
              <div className="book-cover-content">
                <h1>{book.title}</h1>
                <p>by {book.author}</p>
              </div>
            </div>
            
            <div className="book-info">
              <h1 className="book-title">{book.title}</h1>
              <p className="book-author">by {book.author}</p>
              
              <div className="book-meta">
                <div className="book-rating">
                  {book.rating}
                  <span className="stars">{renderStars(book.rating)}</span>
                </div>
                <span className="book-year">{book.year}</span>
                {book.giftWorthy && <span className="gift-badge">🎁 Perfect Gift</span>}
              </div>

              <div className="book-genres">
                {book.genre.map(genre => (
                  <span key={genre} className="book-genre">{genre}</span>
                ))}
              </div>

              {book.romanticTheme && (
                <div className="romantic-theme">
                  <span className="theme-label">💕 Romantic Theme:</span>
                  <span className="theme-value">{book.romanticTheme}</span>
                </div>
              )}
            </div>
          </div>

          <div className="book-description">
            <h2>About this book</h2>
            <p>{book.description}</p>
          </div>

          {similarBooks.length > 0 && (
            <div className="similar-books">
              <h2>You might also like</h2>
              <div className="similar-books-grid">
                {similarBooks.map(similarBook => (
                  <Link key={similarBook.id} href={`/book/${similarBook.id}`} className="similar-book-card">
                    <div className={`similar-book-cover ${similarBook.coverColor}`}>
                      <span>📚</span>
                    </div>
                    <h3>{similarBook.title}</h3>
                    <p>{similarBook.author}</p>
                    <div className="similar-book-rating">
                      {similarBook.rating} {renderStars(similarBook.rating)}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .book-detail-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 40px 0;
        }

        .book-detail-header {
          display: flex;
          gap: 40px;
          margin-bottom: 40px;
          align-items: flex-start;
        }

        .book-cover {
          width: 200px;
          height: 300px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          flex-shrink: 0;
        }

        .book-cover-content {
          text-align: center;
          color: white;
          padding: 20px;
        }

        .book-cover-content h1 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          font-weight: bold;
        }

        .book-cover-content p {
          font-size: 1rem;
          opacity: 0.9;
        }

        .book-info {
          flex: 1;
        }

        .book-title {
          font-size: 2.5rem;
          color: var(--navy);
          margin-bottom: 10px;
          font-weight: 700;
        }

        .book-author {
          font-size: 1.3rem;
          color: var(--pink);
          margin-bottom: 20px;
          font-weight: 600;
        }

        .book-meta {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
        }

        .book-rating {
          font-size: 1.3rem;
          color: var(--navy);
          font-weight: 600;
        }

        .book-year {
          background: var(--peach);
          padding: 5px 15px;
          border-radius: 20px;
          font-weight: 600;
          color: var(--navy);
        }

        .gift-badge {
          background: linear-gradient(135deg, var(--pink), var(--peach));
          padding: 5px 15px;
          border-radius: 20px;
          font-weight: 600;
          color: var(--navy);
        }

        .book-genres {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
        }

        .book-genre {
          background: linear-gradient(135deg, var(--pink), var(--peach));
          color: var(--navy);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .romantic-theme {
          background: var(--cream);
          padding: 15px;
          border-radius: 15px;
          border: 2px solid var(--peach);
        }

        .theme-label {
          font-weight: 600;
          color: var(--navy);
          margin-right: 10px;
        }

        .theme-value {
          color: var(--pink);
          font-weight: 600;
        }

        .book-description {
          background: var(--white);
          padding: 30px;
          border-radius: 25px;
          box-shadow: 0 10px 30px var(--shadow);
          border: 3px solid var(--peach);
          margin-bottom: 40px;
        }

        .book-description h2 {
          color: var(--navy);
          font-size: 1.5rem;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .book-description p {
          line-height: 1.8;
          color: rgba(26, 42, 79, 0.8);
          font-size: 1.1rem;
        }

        .similar-books {
          background: var(--white);
          padding: 30px;
          border-radius: 25px;
          box-shadow: 0 10px 30px var(--shadow);
          border: 3px solid var(--peach);
        }

        .similar-books h2 {
          color: var(--navy);
          font-size: 1.5rem;
          margin-bottom: 25px;
          font-weight: 700;
        }

        .similar-books-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }

        .similar-book-card {
          text-decoration: none;
          color: inherit;
          background: var(--cream);
          padding: 20px;
          border-radius: 20px;
          text-align: center;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .similar-book-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(247, 165, 165, 0.3);
          border-color: var(--pink);
        }

        .similar-book-cover {
          width: 80px;
          height: 120px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 15px;
          font-size: 2rem;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }

        .similar-book-card h3 {
          color: var(--navy);
          font-size: 1rem;
          margin-bottom: 5px;
          font-weight: 600;
        }

        .similar-book-card p {
          color: var(--pink);
          font-size: 0.9rem;
          margin-bottom: 10px;
        }

        .similar-book-rating {
          font-size: 0.9rem;
          color: var(--navy);
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .book-detail-header {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .book-cover {
            width: 150px;
            height: 225px;
          }

          .book-title {
            font-size: 2rem;
          }

          .book-meta {
            justify-content: center;
            flex-wrap: wrap;
          }

          .similar-books-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}