import React, { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const { login, register } = useContext(AuthContext)
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    role: 'patient',
    ethAddress: ''
  })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (isRegister) {
        await register(form)
      } else {
        await login(form.username, form.password)
      }
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
      alert(isRegister ? 'Registration failed' : 'Login failed')
    }
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginTop:80 }}>
      <h2>{isRegister ? 'Medora Register' : 'Medora Login'}</h2>

      <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:10, width:250 }}>
        {isRegister && (
          <>
            <input
              placeholder="Full Name"
              value={form.fullName}
              onChange={(e)=>setForm({...form, fullName:e.target.value})}
            />
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e)=>setForm({...form, email:e.target.value})}
            />
            <select
              value={form.role}
              onChange={(e)=>setForm({...form, role:e.target.value})}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
            <input
              placeholder="Ethereum Address (optional)"
              value={form.ethAddress}
              onChange={(e)=>setForm({...form, ethAddress:e.target.value})}
            />
          </>
        )}

        <input
          placeholder="Username"
          value={form.username}
          onChange={(e)=>setForm({...form, username:e.target.value})}
        />
        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e)=>setForm({...form, password:e.target.value})}
        />
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>

      <p style={{ marginTop:20 }}>
        {isRegister ? (
          <>
            Already have an account?{' '}
            <button style={{ border:'none', background:'none', color:'blue', cursor:'pointer' }}
                    onClick={() => setIsRegister(false)}>Login</button>
          </>
        ) : (
          <>
            Don’t have an account?{' '}
            <button style={{ border:'none', background:'none', color:'blue', cursor:'pointer' }}
                    onClick={() => setIsRegister(true)}>Register</button>
          </>
        )}
      </p>
    </div>
  )
}
