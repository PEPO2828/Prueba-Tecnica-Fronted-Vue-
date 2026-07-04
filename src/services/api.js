import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  response => response,
  error => {
    if (!error.response) {
      return Promise.reject({
        message: 'No se pudo conectar con el servidor Laravel.',
        errors: {},
        status: null,
      })
    }

    return Promise.reject({
      message: error.response.data?.message || 'Ocurrió un error inesperado.',
      errors: error.response.data?.errors || {},
      status: error.response.status,
    })
  },
)

export default api