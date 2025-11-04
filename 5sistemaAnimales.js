class Animal {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad
    }
    emitirSonido() {
        return `sonido del animal`
    }
}

class Perro extends Animal {
    constructor(nombre, edad) {
        super(nombre, edad)
    }
    emitirSonido() {
        console.log("el perro dice Guau");
    }
}

const perro1 = new Perro("Rocky", 5);
perro1.emitirSonido();

class Gato extends Animal {
    constructor(nombre, edad) {
        super(nombre, edad)
    }
    emitirSonido() {
        console.log("el gato dice Miau");
    }
}

const gato1 = new Gato ("Luna", 3);
gato1.emitirSonido();