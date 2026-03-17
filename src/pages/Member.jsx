import React from 'react'
import  Register  from '../components/Register/Register.jsx';
import Login from '../components/Login/Login.jsx';
import './Member.css'

const Member = () => {
  return (
    <div className='member-container'>
       <h2> Acceso miembros WildSoul🌍</h2>
       <Login />
       <p>¿Aún no estás registrado? Crea tu cuenta WildSoul</p>
     <Register />
    </div>
  )
}

export default Member