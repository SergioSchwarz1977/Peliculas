import style from './style/Header.module.css'
import { Link } from 'react-router-dom'


export const Header = () => {
  return (
    <>
        <header className={style.container}>
            <nav className={style.navbar}>
                <ul className={style.list}>
                    <li><Link to='/'>Inicio</Link></li>
                    <li><Link to='/peliculas'>Películas</Link></li>
                    <li><Link to='/destacadas'>Mejor Calificadas</Link></li>
                </ul>
            </nav>
        </header>
    </>
  )
}
