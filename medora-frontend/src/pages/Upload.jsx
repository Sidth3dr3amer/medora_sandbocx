 
import React, { useState } from 'react'
import axios from '../api/axios'
import { generateKey, encryptFile, exportKey, signKey } from '../utils/crypto'
import { connectWallet, getAddress } from '../utils/metamask'

export default function Upload() {
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [patientId, setPatientId] = useState('')
  const [status, setStatus] = useState('')

  const handleUpload = async () => {
    if (!file || !title || !patientId) return alert('All fields required')
    try {
      setStatus('🔒 Encrypting...')
      const aesKey = await generateKey()
      const { ciphertext, iv } = await encryptFile(aesKey, file)

      await connectWallet()
      const ethAddr = await getAddress()
      const rawKey = await exportKey(aesKey)
      const wrappedKey = await signKey(rawKey)

      const blob = new Blob([ciphertext], { type: file.type })
      const form = new FormData()
      form.append('file', blob, file.name + '.enc')
      form.append('title', title)
      form.append('patientId', patientId)
      form.append('iv', JSON.stringify(Array.from(iv)))
      form.append('wrappedKey', wrappedKey)
      form.append('ethAddress', ethAddr)

      setStatus('🚀 Uploading...')
      const token = localStorage.getItem('token')
      await axios.post('/documents/upload', form, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setStatus('✅ Uploaded successfully!')
    } catch (err) {
      console.error(err)
      setStatus('❌ Upload failed.')
    }
  }

  return (
    <div style={{ padding:20 }}>
      <h2>Upload Encrypted Document</h2>
      <input type="text" placeholder="Patient ID" value={patientId} onChange={e=>setPatientId(e.target.value)} />
      <input type="text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input type="file" onChange={e=>setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Encrypt & Upload</button>
      <p>{status}</p>
    </div>
  )
}
