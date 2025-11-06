 
export async function generateKey() {
  return await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt'])
}

export async function encryptFile(key, file) {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const data = new Uint8Array(await file.arrayBuffer())
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data)
  return { ciphertext, iv }
}

export async function exportKey(key) {
  const raw = await crypto.subtle.exportKey('raw', key)
  return new Uint8Array(raw)
}

export async function signKey(rawKey) {
  const hex = '0x' + Array.from(rawKey).map(b => b.toString(16).padStart(2, '0')).join('')
  const msg = 'Medora Key: ' + hex
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
  const sig = await window.ethereum.request({ method: 'personal_sign', params: [msg, accounts[0]] })
  return sig
}
