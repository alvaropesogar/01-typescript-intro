function classDecorator(constructor: any) {

    return class extends constructor {
        newProperty = 'new property';
        hello = 'override';
    }
}

// @classDecorator
export class SuperClass {
    public myProperty: string = 'Hello World';

    print() {
        console.log(this.myProperty);
    }
}

console.log(SuperClass);

const myClass = new SuperClass();
console.log(myClass);