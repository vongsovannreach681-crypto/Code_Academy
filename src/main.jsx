import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ProductsList from './components/ProductsList.jsx'
import Course from './pages/Course.jsx'
import HeroSection from './components/HeroSection.jsx'
import Productspage from './pages/Productspage.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/course",
    element: <Course />,
  }
  ,
  {
    path: "/about",
    element: <HeroSection />,
  },
  {
    path:"/products",
    element:<ProductsList/>
  },{
    path:"/productDetails/:id",
    element:<Productspage/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
