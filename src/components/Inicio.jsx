import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import style from './style/Header.module.css'

export const Inicio = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_KEY = import.meta.env.VITE_API_KEY
  const API_URL = 'https://api.themoviedb.org/3/movie/popular'

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(`${API_URL}?api_key=${API_KEY}&language=es-ES`)
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`)
        }
        const data = await response.json()
        setMovies(data.results.slice(0, 6))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [API_KEY])

  return (
    <div style={{ padding: '2rem' }}>
      <section style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1>🎬 MovieFlix</h1>
        <p>Descubrí las mejores películas</p>
      </section>

      <section>
        <h2 className={style.title}>Películas destacadas</h2>
        {loading && <p>Cargando...</p>}
        {error && <p>Error: {error}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          {movies.map((movie) => (
            <Link 
              key={movie.id} 
              to={`/detalle/${movie.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                <img 
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                  alt={movie.title}
                  style={{ width: '100%', height: 'auto' }}
                />
                <div style={{ padding: '1rem' }}>
                  <h3>{movie.title}</h3>
                  <p>⭐ {movie.vote_average.toFixed(1)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
