import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider,createRoutesFromElements,Route} from 'react-router-dom'
import Home from './components/Home'
import ManageReservations from './components/ManageReservations'
import MyProfile from './components/MyProfile'
import Login from './components/Login'


const routeDefinitions = createRoutesFromElements(
  <Route path="/" element={<App/>}>
    <Route index element={<Home/>}/>
    <Route path="/home" element={<Home/>}/>
    <Route path="/managereservations" element={<ManageReservations/>}/>
    <Route path="/myprofile" element={<MyProfile/>}/>
    <Route path="/login" element={<Login/>}/>
  </Route>
)
const appouter = createBrowserRouter(routeDefinitions);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appouter} />
  </StrictMode>,
)
