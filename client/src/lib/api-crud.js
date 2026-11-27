const headers = (token) => ({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
})

const request = async (url, options) => {
  try {
    const response = await fetch(url, options)
    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
      return { error: data.error || `Request failed (${response.status})` }
    }
    return data
  } catch (err) {
    console.log(err)
    return { error: 'Could not reach the server' }
  }
}

const makeApi = (base) => ({
  list: (token) => request(base, { method: 'GET', headers: headers(token) }),
  read: (id, token) => request(`${base}/${id}`, { method: 'GET', headers: headers(token) }),
  create: (item, token) =>
    request(base, { method: 'POST', headers: headers(token), body: JSON.stringify(item) }),
  update: (id, item, token) =>
    request(`${base}/${id}`, { method: 'PUT', headers: headers(token), body: JSON.stringify(item) }),
  remove: (id, token) => request(`${base}/${id}`, { method: 'DELETE', headers: headers(token) }),
})

export const projectApi = makeApi('/api/projects')
export const qualificationApi = makeApi('/api/qualifications')
export const contactApi = makeApi('/api/contacts')
export const userApi = makeApi('/api/users')
