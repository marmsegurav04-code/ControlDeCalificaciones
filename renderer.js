let estudiantes = [];
let indiceEditar = -1;

const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tablaEstudiantes");
const buscar = document.getElementById("buscar");

formulario.addEventListener("submit", guardarEstudiante);

buscar.addEventListener("keyup", mostrarTabla);

function guardarEstudiante(e) {

    e.preventDefault();

    const cuenta = document.getElementById("cuenta").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const asignatura = document.getElementById("asignatura").value.trim();

    const p1 = Number(document.getElementById("parcial1").value);
    const p2 = Number(document.getElementById("parcial2").value);
    const p3 = Number(document.getElementById("parcial3").value);

    if (
        !cuenta ||
        !nombre ||
        !asignatura
    ) {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (
        p1 < 0 || p1 > 100 ||
        p2 < 0 || p2 > 100 ||
        p3 < 0 || p3 > 100
    ) {
        alert("Las notas deben estar entre 0 y 100");
        return;
    }

    const promedio = ((p1 + p2 + p3) / 3).toFixed(2);

    const estado =
        promedio >= 70
        ? "Aprobado"
        : "Reprobado";

    const estudiante = {
        cuenta,
        nombre,
        asignatura,
        p1,
        p2,
        p3,
        promedio,
        estado
    };

    if (indiceEditar === -1) {
        estudiantes.push(estudiante);
    } else {
        estudiantes[indiceEditar] = estudiante;
        indiceEditar = -1;
    }

    formulario.reset();

    mostrarTabla();
}

function mostrarTabla() {

    tabla.innerHTML = "";

    const texto = buscar.value.toLowerCase();

    const filtrados = estudiantes.filter(est =>
        est.nombre.toLowerCase().includes(texto)
    );

    filtrados.forEach((est, index) => {

        tabla.innerHTML += `
        <tr>
            <td>${est.cuenta}</td>
            <td>${est.nombre}</td>
            <td>${est.asignatura}</td>
            <td>${est.p1}</td>
            <td>${est.p2}</td>
            <td>${est.p3}</td>
            <td>${est.promedio}</td>
            <td>${est.estado}</td>
            <td>
                <button onclick="editar(${index})">
                    Editar
                </button>

                <button onclick="eliminar(${index})">
                    Eliminar
                </button>
            </td>
        </tr>
        `;
    });

    actualizarEstadisticas();
}

function editar(index) {

    const est = estudiantes[index];

    document.getElementById("cuenta").value = est.cuenta;
    document.getElementById("nombre").value = est.nombre;
    document.getElementById("asignatura").value = est.asignatura;
    document.getElementById("parcial1").value = est.p1;
    document.getElementById("parcial2").value = est.p2;
    document.getElementById("parcial3").value = est.p3;

    indiceEditar = index;
}

function eliminar(index) {

    if (confirm("¿Eliminar estudiante?")) {

        estudiantes.splice(index, 1);

        mostrarTabla();
    }
}

function actualizarEstadisticas() {

    document.getElementById("totalEstudiantes")
        .textContent = estudiantes.length;

    const aprobados =
        estudiantes.filter(
            e => e.estado === "Aprobado"
        ).length;

    const reprobados =
        estudiantes.filter(
            e => e.estado === "Reprobado"
        ).length;

    document.getElementById("aprobados")
        .textContent = aprobados;

    document.getElementById("reprobados")
        .textContent = reprobados;

    let suma = 0;

    estudiantes.forEach(est => {
        suma += Number(est.promedio);
    });

    const promedioGeneral =
        estudiantes.length > 0
        ? (suma / estudiantes.length).toFixed(2)
        : 0;

    document.getElementById("promedioGeneral")
        .textContent = promedioGeneral;
}