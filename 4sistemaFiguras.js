class Figura {
    constructor(color) {
        this.color = color
    }
    area(){
        return 0
    }
}

class Rectangulo extends Figura {
    constructor(color, base, altura) {
        super(color);
        this.base = base;
        this.altura = altura;
        this.areaRectangulo = this.base * this.altura
    }
    area() {
        console.log(`el area del rectagulo es: ${this.areaRectangulo}`);
    }
}

const rectagulo1 = new Rectangulo("rojo", 5, 2);
rectagulo1.area();

class Circulo extends Figura {
    constructor(color, radio) {
        super(color);
        this.radio = radio;
        this.areaCirculo = Math.PI * (this.radio ** 2)
    }
    area() {
        console.log(`el area del rectagulo es: ${this.areaCirculo}`);
    }
}

const circulo1 = new Circulo("naranja", 5);
circulo1.area();