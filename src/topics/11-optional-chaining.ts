export interface Passenger {
  name: string;
  children?: string[];
}  

const passenger1: Passenger = {
  name: 'Álvaro'
};

const passenger2: Passenger = { 
    name: 'Alejandra',
    children: ['Natalia', 'Gabriel']
}


/**
 * Optional chaining is a feature in TypeScript that allows you to safely access nested properties of an object without having to check if each property in the chain exists. It is denoted by the `?.` operator. If any part of the chain is `null` or `undefined`, the entire expression will return `undefined` instead of throwing an error.
 * @param passenger 
 */
const printChildren = (passenger: Passenger) => {
    const howManyChildren = passenger.children?.length || 0; // Optional chaining operator (?.) is used to safely access the length property of the children array. If children is undefined, it will return undefined instead of throwing an error. The || 0 part ensures that if children is undefined, howManyChildren will be set to 0.

    console.log(howManyChildren);
}

printChildren(passenger1);
printChildren(passenger2);