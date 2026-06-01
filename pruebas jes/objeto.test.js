function crearUsuario(){
    return{
        nombre: 'Carlos',
        edad: 25
    };
}

test('validar objeto usuario', () =>{
    expect(crearUsuario()).toEqual({
        nombre: 'Carlos',
        edad: 25
    });

    
});