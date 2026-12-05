import axios from 'axios'
const tallaAPI = axios.create({
    baseURL: 'http://localhost:3001/api/talla'
});

export default tallaAPI;