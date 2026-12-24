import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import scrollIcon from '../assets/scroll.png'
import cartIcon from '../assets/icon.png'

const RootLayout = () => {
  return (
    <>
      <Outlet />
      <Footer />

    </>
  )
}

export default RootLayout