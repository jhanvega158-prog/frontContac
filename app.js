const API = "http://localhost:8080/api/autores";

const form = document.getElementById("formAutor");
const tabla = document.getElementById("tablaAutores");

document.addEventListener("DOMContentLoaded", cargarAutores);


function cargarAutores() {

    fetch(API)
        .then(response => response.json())
        .then(data => {

            tabla.innerHTML = "";

            data.forEach(autor => {

                tabla.innerHTML += `
                    <tr>
                        <td>${autor.id}</td>
                        <td>${autor.nombre}</td>
                        <td>${autor.nacionalidad}</td>

                        <td>

                            <button
                                class="btn btn-warning btn-sm"
                                onclick="editar(
                                    ${autor.id},
                                    '${autor.nombre}',
                                    '${autor.nacionalidad}'
                                )">

                                Editar

                            </button>

                            <button
                                class="btn btn-danger btn-sm"
                                onclick="eliminar(${autor.id})">

                                Eliminar

                            </button>

                        </td>

                    </tr>
                `;

            });

        });

}


form.addEventListener("submit", function(e){

    e.preventDefault();

    const id=document.getElementById("id").value;

    const autor={

        nombre:document.getElementById("nombre").value,

        nacionalidad:document.getElementById("nacionalidad").value

    };

    if(id==""){

        fetch(API,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(autor)

        })

        .then(()=>{

            form.reset();

            cargarAutores();

        });

    }else{

        fetch(API+"/"+id,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(autor)

        })

        .then(()=>{

            form.reset();

            document.getElementById("id").value="";

            cargarAutores();

        });

    }

});

function editar(id,nombre,nacionalidad){

    document.getElementById("id").value=id;

    document.getElementById("nombre").value=nombre;

    document.getElementById("nacionalidad").value=nacionalidad;

}



function eliminar(id){

    if(confirm("¿Desea eliminar este autor?")){

        fetch(API+"/"+id,{

            method:"DELETE"

        })

        .then(()=>{

            cargarAutores();

        });

    }

}