export function whatsMyType<T>(argument: T) {

    return argument;
}

const myString = whatsMyType<string>('Hola Mundo');
const myNumber = whatsMyType<number>(42);
const myArray = whatsMyType<number[]>([1, 2, 3]);

console.log(myString.split('')); // Esto funciona porque TypeScript infiere que myString es de tipo string
console.log(myNumber.toFixed());
console.log(myArray.length);