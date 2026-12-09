import axios from 'axios'
const categoriasAPI = axios.create({
    baseURL: 'http://localhost:3001/api/categorias'
});

export default categoriasAPI;