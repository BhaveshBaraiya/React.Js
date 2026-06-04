import React from 'react'
import { Navbar } from '../components/Navbar'
import { SinglePageNavbar } from '../components/SinglePageNavbar'
import {Footer} from '../components/Footer'

function MainLayout({children}) {
  return (
    <>
    <SinglePageNavbar/>
    {/* <Navbar/> */}
    <main>
      {children}
    </main>
    <Footer/>
    </>
  )
}

export default MainLayout
