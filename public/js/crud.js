const form =
document.getElementById(
    'formUsuario'
);

const tabla =
document.getElementById(
    'tablaUsuarios'
);

const idUsuario =
document.getElementById(
    'idUsuario'
);

const nombre =
document.getElementById(
    'nombre'
);

const edad =
document.getElementById(
    'edad'
);

const activo =
document.getElementById(
    'activo'
);

obtenerUsuarios();

async function obtenerUsuarios() {
    const respuesta =
    await fetch(
        '/api/usuarios'
    );
    const usuarios =
    await respuesta.json();
    tabla.innerHTML = '';
    usuarios.forEach(
        usuario => {
            tabla.innerHTML += `
            <tr>
                <td>${usuario.id}</td>
                <td>${usuario.nombre}</td>
                <td>${usuario.edad}</td>

                <td>
                    ${
                        usuario.activo
                        ? 'Sí'
                        : 'No'
                    }
                </td>

                <td>
                    <button onclick="editarUsuario(${usuario.id})">
                        Editar
                    </button>

                    <button onclick="eliminarUsuario(${usuario.id})">
                        Eliminar
                    </button>
                </td>

            </tr>
            `;
        }
    );
}

form.addEventListener(
    'submit',
    async (e) => {
        e.preventDefault();

        const usuario = {
            nombre:
            nombre.value,
            edad: Number(edad.value),
            activo:
            activo.checked
        };

        if(idUsuario.value){
            await fetch(
                `/api/usuarios/${idUsuario.value}`,
                {
                    method:'PUT',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body:JSON.stringify(usuario)
                }
            );

        }else{
            await fetch(
                '/api/usuarios',
                {
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body:JSON.stringify(usuario)
                }
            );
        }
        form.reset();
        idUsuario.value='';
        obtenerUsuarios();

    }
);

async function editarUsuario(id){
    const respuesta =
    await fetch(
        '/api/usuarios'
    );

    const usuarios =
    await respuesta.json();

    const usuario =
    usuarios.find(
        u => u.id === id
    );

    idUsuario.value =
    usuario.id;

    nombre.value =
    usuario.nombre;

    edad.value =
    usuario.edad;

    activo.checked =
    usuario.activo;
}

async function eliminarUsuario(id){

    const confirmar =
    confirm(
        '¿Eliminar usuario?'
    );

    if(!confirmar){
        return;
    }

    await fetch(
        `/api/usuarios/${id}`,
        {
            method:'DELETE'
        }
    );

    obtenerUsuarios();
}