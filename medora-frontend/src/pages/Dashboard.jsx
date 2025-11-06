 
import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import axios from '../api/axios'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext)
  const [patients, setPatients] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get('/patients')
        setPatients(res.data)
      } catch (err) {
        console.warn(err.message)
      }
    }
    load()
  }, [])

  return (
    <div style={{ padding:20 }}>
      <Navbar />
      <h2>Welcome {user?.username}</h2>
      <button onClick={() => navigate('/upload')}>Upload Document</button>
      <button onClick={logout} style={{ marginLeft:10 }}>Logout</button>

      <h3 style={{ marginTop:30 }}>Patients</h3>
      <ul>
        {patients.map(p => <li key={p._id}>{p.name} ({p.gender})</li>)}
      </ul>
    </div>
  )
}
