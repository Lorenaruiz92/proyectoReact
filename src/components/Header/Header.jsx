import React from 'react'
import { NavLink, useLocation, useNavigate} from 'react-router-dom'
import CartIcon from '../CartIcon/CartIcon.jsx';
import SearchTravel from '../SearchTravel/SearchTravel.jsx';
import './Header.css'
const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isHome = location.pathname === "/";
  return (
    <div className='header-container'>
        <div className="header-left">
        <h1 onClick={() => navigate("/")} className="logo-click"> Viajes WildSoul🌍 </h1>
        <p>Un mundo por descubrir</p>
        </div>
          <nav>
            <NavLink to="/travels">Viajes</NavLink>
            <NavLink to="/about">Conócenos</NavLink>
            <NavLink to="/favorites">Favoritos</NavLink>
            <NavLink to="/places">Emblemáticos</NavLink>
            <br />
            <NavLink to="/member">🙋‍♂️</NavLink>
            <CartIcon />
          </nav>
          {isHome && (
         <div className="header-home-content">
          <h2>Viaja y descubre una aventura salvaje en los diferentes rincones del mundo.</h2>
          <SearchTravel />
         </div>
          )}
        
    </div>
  )
}

export default Header