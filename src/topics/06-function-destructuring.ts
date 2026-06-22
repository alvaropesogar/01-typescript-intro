export interface Product {
    description: string;
    price: number;
}

const phone: Product = {
    description: 'Nokia A1',
    price: 150
}

const tablet: Product = {
    description: 'iPad Air',
    price: 350
}

const shoppingCart = [phone, tablet];
const tax = 0.21;


interface TaxCalculationOptions {
    products: Product[];
    tax: number;
}   


export function taxCalculation( options: TaxCalculationOptions ): [number, number] {

    const { products, tax } = options; 
    let total = 0;

    products.forEach( ({ price }) => {
        total += price;
    });


    return [total, total * tax];
}




let [total, totalWithTax] = taxCalculation({ 
    products: shoppingCart, 
    tax
});

console.log('Total:', total);
console.log('Total + Tax:',totalWithTax);