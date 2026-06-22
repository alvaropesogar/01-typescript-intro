const name: string = 'Alvaro'; // Podemos asignar un string a la variable name
let hpPoints: number | 'FULL' = 95; // Podemos asignar un número o un string a la variable hpPoints
const isAlive: boolean = true; // Podemos asignar un booleano a la variable isAlive

hpPoints = 'FULL';

console.log({ name, hpPoints, isAlive });

export {};