import axios from 'axios'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
const allowedDomains = (
  import.meta.env.VITE_API_ALLOWED_DOMAINS || 'localhost,127.0.0.1'
)
  .split(',')
  .map((domain) => domain.trim().toLowerCase())
  .filter(Boolean)

const api = axios.create({
  baseURL: `${apiBaseUrl.replace(/\/+$/, '')}/api`,
})

api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url || '', config.baseURL)

  if (
    !['http:', 'https:'].includes(requestUrl.protocol) ||
    !allowedDomains.includes(requestUrl.hostname.toLowerCase())
  ) {
    return Promise.reject(
      new Error(`Blocked API request to non-whitelisted domain: ${requestUrl.hostname}`),
    )
  }

  return config
})

export default api
