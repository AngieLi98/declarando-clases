class Vehiculos {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año
    }
    obtenerDetalles() {
        return `La marca es: ${this.marca}, el modelo es: ${this.modelo} y el año es: ${this.año}`;
    }
}

class Coche extends Vehiculos {
    constructor(marca, modelo, año, numeroPuertas) {
        super(marca, modelo, año);
        this.numeroPuertas = numeroPuertas;
    }
    detalles() {
        console.log(`${this.obtenerDetalles()} y el numero de puertas es: ${this.numeroPuertas}`);
    }
}

const coche1 = new Coche("Renault", "Duster", 2022, 4);
coche1.detalles();

class Moto extends Vehiculos {
    constructor(marca, modelo, año, cilindrada) {
        super(marca, modelo, año);
        this.cilindrada = cilindrada;
    }
    detalles() {
        console.log(`${this.obtenerDetalles()} y la cilindrada es: ${this.cilindrada}`);
    }
}

const moto1 = new Moto("Yamaha", "DT 175", 2022, "286 cc");
moto1.detalles();