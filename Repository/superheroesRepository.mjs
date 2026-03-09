//Repository/superheroesRepository.mjs//

import fs from 'fs';
import path, { dirname } from 'path';
import{fileURLToPath} from 'url';
import superheroesDataSource from './superheroesDataSource.mjs';

const __filename =fileURLToPath(import.meta.url);
const __dirname =path.dirname( __filename)

export default class superheroesFileRepository extends superheroesDataSource {
    constructor(){
        super();
        this.superheroesFilePath=path.join( __dirname,'../superheroes.txt');
    }

obtenerTodos(){
    const data=fs.readFileSync(this.superheroesFilePath,'utf-8');
    
    return JSON.parse(data);
}
}

// ... (todo tu código anterior)

// 1. Instanciamos la clase
const repository = new superheroesFileRepository();

// 2. Llamamos al método y guardamos el resultado
const heroes = repository.obtenerTodos();

// 3. ¡Lo mostramos en la consola!
console.log(heroes);