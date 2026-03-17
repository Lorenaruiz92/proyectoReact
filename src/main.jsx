import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import About from './pages/About.jsx'
import Travels from './pages/Travels.jsx'
import Travel from './pages/Travel.jsx'
import Favorites from './pages/Favorites.jsx'
import Member from './pages/Member.jsx'
import Places from './pages/Places.jsx'
import NotFound from './pages/404.jsx'
import Cart from './components/Cart/Cart.jsx';
import Login from "./components/Login/Login.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { AuthProvider } from "./hooks/useAuth.jsx";
import TravelForm from './components/TravelForm/TravelForm.jsx'
import React, { StrictMode } from 'react'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
     <AuthProvider>
      <BrowserRouter basename="/">
       <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<></>} />
          <Route path="about" element={<About />} />
          <Route path="member" element={<Member />} />
          <Route path="places" element={<Places />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="travels" element={<Travels />} />
          <Route path="travel/:id" element={<Travel />} />
          <Route path="login" element={<Login />} />
          <Route path="create-travel" element={<TravelForm />} />
          <Route path="edit-travel/:id" element={<TravelForm />} />
          <Route path="cart" element={<Cart />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
     </BrowserRouter>
    </AuthProvider>
  </CartProvider>
 </StrictMode>
)

