import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'


export const DetalleMovie = () => {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_KEY = import.meta.env.VITE_API_KEY
  const API_URL = `https://api.themoviedb.org/3/movie/${id}`

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(`${API_URL}?api_key=${API_KEY}&language=es-ES`)
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`)
        }
        const data = await response.json()
        setMovie(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMovie()
  }, [id, API_KEY])

  if (loading) return <div style={{ padding: '2rem' }}>Cargando detalles...</div>
  if (error) return <div style={{ padding: '2rem' }}>Error: {error}</div>
  if (!movie) return <div style={{ padding: '2rem' }}>No se encontró la película</div>

  return (
    <div style={{ padding: '2rem' }}>
      <Link to="/peliculas" style={{ display: 'inline-block', marginBottom: '1rem', color: '#007bff', textDecoration: 'none' }}>
        ← Volver a la lista
      </Link>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div>
          <img 
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
            alt={movie.title}
            style={{ borderRadius: '8px', maxWidth: '300px' }}
          />
        </div>
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1>{movie.title}</h1>
          {movie.tagline && <p style={{ fontStyle: 'italic', color: '#666' }}>{movie.tagline}</p>}
          
          <p><strong>Calificación:</strong> ⭐ {movie.vote_average.toFixed(1)}/10</p>
          <p><strong>Fecha de estreno:</strong> {movie.release_date}</p>
          <p><strong>Duración:</strong> {movie.runtime} minutos</p>
          
          <div style={{ marginTop: '1rem' }}>
            <strong>Géneros:</strong>
            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {movie.genres.map((genre) => (
                <span key={genre.id} style={{ backgroundColor: '#007bff', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
          
          <div style={{ marginTop: '1.5rem' }}>
            <h3>Sinopsis</h3>
            <p style={{ lineHeight: '1.6' }}>{movie.overview}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
