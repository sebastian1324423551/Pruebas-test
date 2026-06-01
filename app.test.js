const { celsiusToFahrenheit, fahrenheitToCelsius } = require('./temperature');
const { validatePassword } = require('./password');
const { agregarUsuario, buscarUsuario, eliminarUsuario, obtenerUsuarios } = require('./userManager');

describe('Conversor de Temperatura', () => {
    test('Celsius a Fahrenheit: 0°C = 32°F', () => {
        expect(celsiusToFahrenheit(0)).toBeCloseTo(32);
    });

    test('Celsius a Fahrenheit: 100°C = 212°F', () => {
        expect(celsiusToFahrenheit(100)).toBeCloseTo(212);
    });

    test('Celsius a Fahrenheit: -40°C = -40°F', () => {
        expect(celsiusToFahrenheit(-40)).toBeCloseTo(-40);
    });

    test('Fahrenheit a Celsius: 32°F = 0°C', () => {
        expect(fahrenheitToCelsius(32)).toBeCloseTo(0);
    });

    test('Fahrenheit a Celsius: 212°F = 100°C', () => {
        expect(fahrenheitToCelsius(212)).toBeCloseTo(100);
    });

    test('Fahrenheit a Celsius: -40°F = -40°C', () => {
        expect(fahrenheitToCelsius(-40)).toBeCloseTo(-40);
    });
});

describe('Validador de Contraseña', () => {
    test('Contraseña válida pasa todas las validaciones', () => {
        const result = validatePassword('HolaMundo1');
        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
    });

    test('Rechaza contraseña sin mayúsculas', () => {
        const result = validatePassword('holamundo1');
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Debe contener al menos una mayúscula');
    });

    test('Rechaza contraseña sin números', () => {
        const result = validatePassword('HolaMundo');
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Debe contener al menos un número');
    });

    test('Rechaza contraseña con longitud menor a 8', () => {
        const result = validatePassword('Ho1');
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Debe tener al menos 8 caracteres');
    });

    test('Reporta múltiples errores juntos', () => {
        const result = validatePassword('a');
        expect(result.valid).toBe(false);
        expect(result.errors.length).toBeGreaterThanOrEqual(3);
    });
});

describe('Gestor de Usuarios', () => {
    beforeEach(() => {
        while (obtenerUsuarios().length > 0) {
            eliminarUsuario(obtenerUsuarios()[0].id);
        }
        agregarUsuario('Ana');
        agregarUsuario('Luis');
    });

    test('Agregar usuario correctamente', () => {
        const nuevo = agregarUsuario('Carlos');
        expect(nuevo).toEqual({ id: 3, nombre: 'Carlos' });
        expect(obtenerUsuarios()).toHaveLength(3);
    });

    test('Agregar usuario con nombre inválido', () => {
        const result = agregarUsuario('');
        expect(result).toEqual({ error: 'Nombre inválido' });
    });

    test('Buscar usuario por ID', () => {
        const user = buscarUsuario(1);
        expect(user).toEqual({ id: 1, nombre: 'Ana' });
    });

    test('Buscar usuario por nombre', () => {
        const user = buscarUsuario('Luis');
        expect(user).toEqual({ id: 2, nombre: 'Luis' });
    });

    test('Buscar usuario inexistente devuelve null', () => {
        expect(buscarUsuario(999)).toBeNull();
        expect(buscarUsuario('Inexistente')).toBeNull();
    });

    test('Eliminar usuario existente', () => {
        const eliminado = eliminarUsuario(1);
        expect(eliminado).toEqual({ id: 1, nombre: 'Ana' });
        expect(obtenerUsuarios()).toHaveLength(1);
    });

    test('Eliminar usuario inexistente devuelve error', () => {
        const result = eliminarUsuario(999);
        expect(result).toEqual({ error: 'Usuario no encontrado' });
    });
});
