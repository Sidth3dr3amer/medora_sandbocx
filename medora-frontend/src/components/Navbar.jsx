import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{ background:'#f4f4f4', padding:'10px' }}>
      <Link to="/dashboard">Dashboard</Link> | {' '}
      <Link to="/upload">Upload</Link>
    </nav>
  )
}
 
