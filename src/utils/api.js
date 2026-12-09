import { forgetLogin } from '../currentUser.js'

const API_URL = import.meta.env.VITE_API_URL || '/api'

async function readResponse(res) {
  
  if (res.status === 204) {
    return null
  }

  let data
  try {
    data = await res.json()
  } catch {
    
    throw new Error('The server answered ' + res.status + '. Is Spring Boot running?')
  }

  
  if (!res.ok) {
    const message = data.error || data.message || 'The server answered ' + res.status
    
    if (message === 'Login is required') forgetLogin()
    throw new Error(message)
  }
  return data
}


async function send(method, path, body) {
  const res = await fetch(API_URL + path, {
    method,
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  return readResponse(res)
}

export function getJson(path) {
  return send('GET', path)
}

export function postJson(path, body) {
  return send('POST', path, body)
}

export function putJson(path, body) {
  return send('PUT', path, body)
}

export function patchJson(path, body) {
  return send('PATCH', path, body)
}

export function deleteJson(path) {
  return send('DELETE', path)
}