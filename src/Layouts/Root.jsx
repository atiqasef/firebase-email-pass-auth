import React from 'react'
import Navbar from '../assets/components/Navbar/Navbar'
import { Outlet } from 'react-router'

export default function Root() {
  return (
    <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
    </div>
  )
}
