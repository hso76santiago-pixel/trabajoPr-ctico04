//server.mjs
import express from 'express';


import {obtenerSuperheroesPorIdController,obtenerSuperheroesPorAtributoController , obtenerSuperheroeMayoresDe30Controller }



 from './Controllers/superheroesControllers.mjs';
 const app = express();
 const PORT = 3000;
 //Rutaas
    app.get('/superheroes/id/:id', obtenerSuperheroesPorIdController);
    app.get`/superheroes/edad/mayorA30`,obtenerSuperheroeMayoresDe30Controller;
    app.get('/superheroes/atributo/:atributo/:valor',obtenerSuperheroesPorAtributoController);

    
    
    //levantar el servidor puerto 3005
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });


