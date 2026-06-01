const {sumar, dividir, restar, multiplicar} = require('./matematicas');


test('sumar correctamente',()=>{
    expect(sumar(5,3)).toBe(8);
})

test('restar correcatmente',()=>{
    expect(restar(10,4)).toBe(6);
})

test('multiplicar correctamente', ()=>{
    expect(multiplicar(6,7)).toBe(42);
})

test('dividir correctamente',()=>{
    expect(dividir(20,4)).toBe(5);
})

test('debe sumar dos numeros', ()=>{

    let x=24
    let y=5 
    expect(sumar(x,y)).toBe(29);
    expect(sumar(x,y)).toBeGreaterThan(20);
})

test('debe generar error', ()=>{
    expect(() => dividir(10,0)).toThrow()
})