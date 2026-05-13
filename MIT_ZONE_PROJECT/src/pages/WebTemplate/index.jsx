import React from 'react'
import { Outlet } from 'react-router-dom'
import Nav from './_comnponent/Nav'
import Footer from './_comnponent/footer/index.jsx'

const WebTemplate = () => {
  return (
    <div>
      <Nav/>
      <Outlet />
      <Footer/>
    </div>
  )
}

export default WebTemplate
