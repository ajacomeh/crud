console.log("Hola mundo");

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const archivoUsuarios = './usuarios.json';

function leerUsuarios() {
    const data = fs.readFileSync(
        archivoUsuarios,
        'utf8'
    );

    return JSON.parse(data);
}

function guardarUsuarios(usuarios) {

    fs.writeFileSync(
        archivoUsuarios,
        JSON.stringify(
            usuarios,
            null,
            2
        )
    );
}

/* ===========================
   RUTAS INICIALES
=========================== */

app.get('/', (req, res) => {

    res.send(
        'Mi primera api con EXPRESS'
    );

});

app.get('/usuario', (req, res) => {

    res.json({
        id: 1,
        nombre: 'Josue',
        edad: 30,
        activo: true
    });

});

app.get('/holamundo', (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            'holamundo.html'
        )
    );

});

/* ===========================
   CRUD HTML
=========================== */

app.get('/crud', (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            'public',
            'crud.html'
        )
    );

});

/* ===========================
   API CRUD
=========================== */

app.get('/api/usuarios', (req, res) => {

    const usuarios =
    leerUsuarios();

    res.json(usuarios);

});

app.post('/api/usuarios', (req, res) => {

    const usuarios =
    leerUsuarios();

    const nuevoUsuario = {

        id: Date.now(),

        nombre:
        req.body.nombre,

        edad:
        Number(
            req.body.edad
        ),

        activo:
        req.body.activo

    };

    usuarios.push(
        nuevoUsuario
    );

    guardarUsuarios(
        usuarios
    );

    res.status(201)
       .json(
        nuevoUsuario
       );

});

app.put('/api/usuarios/:id', (req, res) => {

    const id =
    Number(
        req.params.id
    );

    const usuarios =
    leerUsuarios();

    const index =
    usuarios.findIndex(
        usuario =>
        usuario.id === id
    );

    if (index === -1) {

        return res
        .status(404)
        .json({
            mensaje:
            'Usuario no encontrado'
        });

    }

    usuarios[index] = {

        id,

        nombre:
        req.body.nombre,

        edad:
        Number(
            req.body.edad
        ),

        activo:
        req.body.activo

    };

    guardarUsuarios(
        usuarios
    );

    res.json(
        usuarios[index]
    );

});

app.delete('/api/usuarios/:id', (req, res) => {

    const id =
    Number(
        req.params.id
    );

    let usuarios =
    leerUsuarios();

    usuarios =
    usuarios.filter(
        usuario =>
        usuario.id !== id
    );

    guardarUsuarios(
        usuarios
    );

    res.json({
        mensaje:
        'Usuario eliminado'
    });

});

app.listen(PORT, () => {

    console.log(
        `Servidor ejecutandose en puerto ${PORT}`
    );

});