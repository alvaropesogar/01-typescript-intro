export class Person {

    public name: string;
    public age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

}

export class Hero extends Person {
    
    public realName: string;
    
    constructor(
        name: string,
        age: number,
        realName: string
    ) {
        super(name, age);
        this.realName = realName;
    }
}

const persona = new Hero('Juan', 30, 'Juan Pérez');

console.log(persona);