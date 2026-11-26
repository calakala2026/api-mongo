import express from "express"

const routerServicios=express.Router();

//http://localhost:3000/servicios
routerServicios.get('/servicios', (req, res) => {
    res.send('respuesta desde la ruta servicios');
})
//http://localhost:3000/productos
routerServicios.get('/productos', (req, res) => {
    res.send('respuesta desde la ruta productos');
})

export default routerServicios