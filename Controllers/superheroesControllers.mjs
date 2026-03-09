//Controller/superheroesControllers.mjs

import {obtenerSuperheroesId, buscarSuperheroesPorAtributo, obtenerSuperheroesMayoresDe30} 
from '../Services/superheroesService.mjs';


    import{renderizarListaSuperheroes} 
    from '../views/response.mjs';

    export function obtenerSuperheroesPorAtributoController(req, res) {
        const { atributo,valor } = req.params;
        const superheroes = obtenerSuperheroesPorAtributoController(atributo,valor);
        
        if(superheroes.length > 0) {
            res.send(renderizarListaSuperheroes(superheroes));
        } else {
            res.status(404).send({ message:' no se encontraron superheroes con ese atributo' });
        }}


    export function obtenerSuperheroesPorIdController(req, res) {
        
        const { id } = req.params;
        const superheroes = obtenerSuperheroesId(parseInt(id));

        if(superheroes) {
           res.send(renderizarListaSuperheroes(superheroes));
        } 
        else {
            res.status(404).send({ message:' no se encontraron superheroes con ese atributo' });
        }

    }
        export function obtenerSuperheroeMayoresDe30Controller(req, res) {
            const superheroes = obtenerSuperheroesMayoresDe30();
            res.send(renderizarListaSuperheroes(superheroes));

        }
        
    