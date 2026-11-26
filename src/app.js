//importaciones terceros luego propias

import express from "express"
import 'dotenv/config'
import routerServicios from "./routes/serviciosRoutes.js";


//variables
const app = express ();
const port = process.env.PORT || 3000;



//rutas
app.use("/", routerServicios)


//metodo: poner servidor a la escucha del puerto

app.listen(port, ()=>{
    console.log("Servidor a la escucha del puerto", port)
})

