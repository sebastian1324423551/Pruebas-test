let usuarios = [
    { id: 1, nombre: 'Ana' },
    { id: 2, nombre: 'Luis' }
];

function agregarUsuario(nombre) {
    if (!nombre || typeof nombre !== 'string') {
        return { error: 'Nombre inválido' };
    }
    const nuevo = {
        id: usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1,
        nombre
    };
    usuarios.push(nuevo);
    return nuevo;
}

function buscarUsuario(termino) {
    if (typeof termino === 'number') {
        return usuarios.find(u => u.id === termino) || null;
    }
    return usuarios.find(u => u.nombre.toLowerCase() === termino.toLowerCase()) || null;
}

function eliminarUsuario(id) {
    const index = usuarios.findIndex(u => u.id === id);
    if (index === -1) {
        return { error: 'Usuario no encontrado' };
    }
    const eliminado = usuarios.splice(index, 1)[0];
    return eliminado;
}

function obtenerUsuarios() {
    return [...usuarios];
}

module.exports = { agregarUsuario, buscarUsuario, eliminarUsuario, obtenerUsuarios };
