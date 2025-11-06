 export async function connectWallet() {
  if (!window.ethereum) throw new Error('MetaMask not installed')
  await window.ethereum.request({ method: 'eth_requestAccounts' })
}

export async function getAddress() {
  const accounts = await window.ethereum.request({ method: 'eth_accounts' })
  return accounts[0]
}


