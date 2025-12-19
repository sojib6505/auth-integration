import {  StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Components/Layout/Root.jsx'
import Home from './Components/Home/Home.jsx'
import Register from './Components/Register/Register.jsx'
import Login from './Components/Login/Login.jsx'
import { AuthContext } from './Context/AuthContext.jsx'
import AuthProvider from './Context/AuthProvider.jsx'


const router = createBrowserRouter([
  {path: '/',
    Component: Root,
    children:[
      {index:true, Component: Home},
      {path:'register', Component: Register},
      {path:'login', Component: Login}
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
       <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
