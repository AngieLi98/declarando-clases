class Empleados {
    constructor(nombre, edad, salarioBase){
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase
    }
    calcularSalario(){
        console.log(`el salario es: ${this.salarioBase}`);
        
    }
}

class Gerente extends Empleados {
    constructor(nombre, edad, salarioBase, bonificacion) {
        super(nombre, edad, salarioBase);
        this.bonificacion = bonificacion;
        this.salarioGerente = this.salarioBase + this.bonificacion
    }
    calcularSalario() {
        console.log(`el salario del gerente es: ${this.salarioGerente}`);
    }
}

const gerente1 = new Gerente("Daniel", 28, 2500000, 500000);
gerente1.calcularSalario();

class Desarrollador extends Empleados {
    constructor(nombre, edad, salarioBase, lenguaje) {
        super(nombre, edad, salarioBase);
        this.lenguaje = lenguaje
    }
}

const desarrollador1 = new Desarrollador("Ana", 30, 2600000, "Java");
desarrollador1.calcularSalario();