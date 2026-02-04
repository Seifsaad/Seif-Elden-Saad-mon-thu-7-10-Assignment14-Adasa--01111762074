import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Home/Home'
import Community from './Community/Community'
import About from './About/About'
import Layout from './layout/Layout'



const router =createBrowserRouter([
  {path: "", element: <Layout />, children:[
    {index: true, element:<Home/>},
    {path: "home", element:<Home/>},
    {path: 'community' , element:<Community/>},
    {path: 'about' , element:<About/>},
    {path:'*' , element:<h1 className='text-center text-danger fs-1 fw-bold vh-100 d-flex justify-content-center align-items-center'>404</h1>},
    
  ]

  },

])
export default function App() {






  return (
    <>

      <RouterProvider router={router} />

    </>
  )
}
