import { Product } from './06-function-destructuring';
import { taxCalculation } from './06-function-destructuring';

const shoppingCart: Product[] = [
    {
        description: 'Nokia A1',
        price: 150
    },
    {
        description: 'iPad Air',
        price: 350
    }   
];

const [total, tax] = taxCalculation({ products: shoppingCart, tax: 0.21 });

console.log('Total:', total);
console.log('Total + Tax:', total + tax);