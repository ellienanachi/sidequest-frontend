// Every request to the Spring Boot backend goes through send().
// It works like Lab 7: fetch, check res.ok, then read the JSON.
const API_URL = import.meta.env.VITE_API_URL || '/api'

async function send(method, path, body) {
  const options = {
    method: method,
    credentials: 'same-origin', // send the login cookie too
    headers: { 'Content-Type': 'application/json' },
  }
  if (body !== undefined) {
    options.body = JSON.stringify(body)
  }

  const res = await fetch(API_URL + path, options)

  // 204 No Content: it worked, and there is nothing to read.
  if (res.status === 204) {
    return null
  }

  // When the backend is not running, the answer is an error page, not JSON.
  const type = res.headers.get('Content-Type') || ''
  if (!type.includes('application/json')) {
    throw new Error('The server answered ' + res.status + '. Is Spring Boot running?')
  }

  const data = await res.json()

  if (!res.ok) {
    // The backend explains what went wrong in {"error": "..."}.
    if (data.error === 'Login is required') {
      // The login ran out: forget it and go back to the landing page.
      localStorage.removeItem('sidequest-user')
      window.location.assign('/')
    }
    throw new Error(data.error || 'The server answered ' + res.status)
  }
  return data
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