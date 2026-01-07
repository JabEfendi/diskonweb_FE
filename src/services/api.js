import axios from 'axios'

export const api = (baseURL) => {
  return axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json'
    }
  })
}