//superheros/superheroesService.mjs//
import superheroesFileRepository from '../Repository/superheroesRepository.mjs';

    const repository = new superheroesFileRepository();

    export function obtenerSuperheroesId(Id) {
        const superheroes = repository.obtenerTodos();
        return superheroes.find(superheroes => superheroes.Id === Id);
    }

    export function buscarSuperheroesPorAtributo(atributo, valor) {
        const superheroes = repository.obtenerTodos();
        return superheroes.filter(hero => String(hero[atributo]).toLocaleLowerCase().includes(valor).toLocaleLowerCase());
    }
    export function obtenerSuperheroesMayoresDe30() {
        const superheroes = repository.obtenerTodos();
        return superheroes.filter(hero => hero.edad > 30 && hero.planetaOrigen === 'Tierra' && hero.poder.length >= 2);
    }