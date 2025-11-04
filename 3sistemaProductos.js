class Producto {
    constructor(nombre, precio, marca){
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca
    }
    descripcion() {
        return `nombre: ${this.nombre}, precio: ${this.precio}, marca: ${this.marca}`
    }
}

class Telefono extends Producto {
    constructor(nombre, precio, marca, almacenamiento, ram) {
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram
    }
    descripcion() {
         console.log(`${super.descripcion()}, almacenamiento: ${this.almacenamiento}, ram: ${this.ram}`);
    }
}

const telefono1 = new Telefono("Galaxy S24 Ultra", 3250000, "Samsung", "256 GB", "16 GB");
telefono1.descripcion();

class Laptop extends Producto {
    constructor(nombre, precio, marca, procesador, pulgadas) {
        super(nombre, precio, marca);
        this.procesador = procesador;
        this.pulgadas = pulgadas
    }
    descripcion() {
         console.log(`${super.descripcion()}, procesador: ${this.procesador}, pulgadas: ${this.pulgadas}`);
    }
}

const laptop1 = new Laptop("HP 14-ep1001la", 2199900, "HP", "Intel Core Ultra 5", 14);
laptop1.descripcion();