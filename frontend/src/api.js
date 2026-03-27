import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api', // Tương ứng port 4000 của Backend
});

export default api;
