function obtenerDatos(){
    return Promise.resolve("Datos obtenidos");
}

test('debe retornar datos', async () =>{
    const datos = await obtenerDatos();
    expect(datos).toBe("Datos obtenidos");
})