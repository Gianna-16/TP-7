// ----- CLASES -----
class Estudiante {
    constructor(nombre, apellido, curso, n1, n2, n3) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.curso = curso;
        this.notas = [Number(n1), Number(n2), Number(n3)];
    }

    getNombre() {
        return this.nombre;
    }

    getApellido() {
        return this.apellido;
    }

    getCurso() {
        return this.curso;
    }

    getPromedio() {
        let suma = this.notas[0] + this.notas[1] + this.notas[2];
        return (suma / 3).toFixed(2);
    }

    getMejorNota() {
        return Math.max(...this.notas);
    }

    getPeorNota() {
        return Math.min(...this.notas);
    }
}

class Escuela {
    constructor() {
        this.listaEstudiantes = [];
    }

    getEstudiantes() {
        return this.listaEstudiantes;
    }

    getCurso(curso) {
        return this.listaEstudiantes.filter(e => e.getCurso() == curso);
    }

    getMinimo(promedio) {
        return this.listaEstudiantes.filter(e => e.getPromedio() >= promedio);
    }

    getNotaMayor() {
        let todas = this.listaEstudiantes.flatMap(e => e.notas);
        return Math.max(...todas);
    }

    getNotaMenor() {
        let todas = this.listaEstudiantes.flatMap(e => e.notas);
        return Math.min(...todas);
    }

    getPromedioGeneral() {
        if (this.listaEstudiantes.length == 0) return 0;
        let suma = 0;
        this.listaEstudiantes.forEach(e => {
            suma += Number(e.getPromedio());
        });
        return (suma / this.listaEstudiantes.length).toFixed(2);
    }

    agregarEstudiante(estudiante) {
        this.listaEstudiantes.push(estudiante);
    }
}

// ----- FUNCIONALIDAD -----
var escuela = new Escuela();

function crear() {
    document.getElementById("crear").style.display = "block";
    document.getElementById("listar").style.display = "none";
    document.getElementById("buscar").style.display = "none";
}

function listar() {
    document.getElementById("crear").style.display = "none";
    document.getElementById("listar").style.display = "block";
    document.getElementById("buscar").style.display = "none";

    var estudiantes = escuela.getEstudiantes();
    var cont = document.getElementById("listar");

    if (estudiantes.length > 0) {
        cont.innerHTML = "";
        for (var i = 0; i < estudiantes.length; i++) {
            var e = estudiantes[i];
            cont.innerHTML += 
                `${e.getNombre()} ${e.getApellido()} | Curso: ${e.getCurso()} | Promedio: ${e.getPromedio()}<br>`;
        }
    } else {
        cont.innerHTML = "No hay estudiantes cargados";
    }
}

function buscar() {
    document.getElementById("crear").style.display = "none";
    document.getElementById("listar").style.display = "none";
    document.getElementById("buscar").style.display = "block";

    let div = document.getElementById("buscar");
    if (escuela.getEstudiantes().length == 0) {
        div.innerHTML = "No hay estudiantes cargados";
        return;
    }

    let mejorNota = escuela.getNotaMayor();
    let peorNota = escuela.getNotaMenor();
    let promedioGeneral = escuela.getPromedioGeneral();
    let cantidad = escuela.getEstudiantes().length;

    div.innerHTML = `
        <h3>Datos Generales</h3>
        Promedio general: ${promedioGeneral} <br>
        Mejor nota: ${mejorNota} <br>
        Peor nota: ${peorNota} <br>
        Cantidad de estudiantes: ${cantidad} <br>
    `;
}

function enviar() {
    var nombre = document.getElementById("nombre").value;
    var apellido = document.getElementById("apellido").value;
    var curso = document.getElementById("curso").value;
    var nota1 = document.getElementById("n1").value;
    var nota2 = document.getElementById("n2").value;
    var nota3 = document.getElementById("n3").value;

    if (nombre == "" || apellido == "" || curso == "" || nota1 == "" || nota2 == "" || nota3 == "") {
        alert("Por favor, completa todos los campos");
        return;
    }

    var estudiante = new Estudiante(nombre, apellido, curso, nota1, nota2, nota3);
    escuela.agregarEstudiante(estudiante);
    alert("Estudiante agregado correctamente");

    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("curso").value = "";
    document.getElementById("n1").value = "";
    document.getElementById("n2").value = "";
    document.getElementById("n3").value = "";
}
