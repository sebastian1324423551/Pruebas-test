const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType } = require('docx');
const fs = require('fs');

const doc = new Document({
    title: 'Proyecto de Tests',
    description: 'Proyecto de tests',
    sections: [{
        properties: {},
        children: [
            new Paragraph({ text: 'Proyecto de Tests', heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER }),
            new Paragraph({ text: 'Conversor de Temperatura, Validador de Contraseña y Gestor de Usuarios', heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, spacing: { after: 300 } }),

            // 1. TEMPERATURA
            new Paragraph({ text: '1. Conversor de Temperatura', heading: HeadingLevel.HEADING_1, spacing: { before: 400 } }),
            new Paragraph({ children: [new TextRun({ text: 'Archivo: ', bold: true }), new TextRun({ text: 'temperature.js' })] }),
            new Paragraph({ text: 'Código:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            new Paragraph({
                spacing: { before: 100 },
                indent: { left: 400 },
                children: [new TextRun({
                    text: 'function celsiusToFahrenheit(celsius) {\n    return (celsius * 9/5) + 32;\n}\n\nfunction fahrenheitToCelsius(fahrenheit) {\n    return (fahrenheit - 32) * 5/9;\n}\n\nmodule.exports = { celsiusToFahrenheit, fahrenheitToCelsius };',
                    font: 'Consolas', size: 18
                })]
            }),

            new Paragraph({ text: 'Pruebas:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            ...makeTable([
                ['Celsius a Fahrenheit: 0°C = 32°F', 'celsiusToFahrenheit(0) → 32'],
                ['Celsius a Fahrenheit: 100°C = 212°F', 'celsiusToFahrenheit(100) → 212'],
                ['Celsius a Fahrenheit: -40°C = -40°F', 'celsiusToFahrenheit(-40) → -40'],
                ['Fahrenheit a Celsius: 32°F = 0°C', 'fahrenheitToCelsius(32) → 0'],
                ['Fahrenheit a Celsius: 212°F = 100°C', 'fahrenheitToCelsius(212) → 100'],
                ['Fahrenheit a Celsius: -40°F = -40°C', 'fahrenheitToCelsius(-40) → -40'],
            ]),

            // 2. PASSWORD
            new Paragraph({ text: '2. Validador de Contraseña', heading: HeadingLevel.HEADING_1, spacing: { before: 400 } }),
            new Paragraph({ children: [new TextRun({ text: 'Archivo: ', bold: true }), new TextRun({ text: 'password.js' })] }),
            new Paragraph({ text: 'Validaciones:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            ...bulletItems(['Longitud mínima de 8 caracteres', 'Debe contener al menos una mayúscula', 'Debe contener al menos un número']),
            new Paragraph({ text: 'Código:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            new Paragraph({
                spacing: { before: 100 },
                indent: { left: 400 },
                children: [new TextRun({
                    text: 'function validatePassword(password) {\n    const errors = [];\n    if (password.length < 8) errors.push("Debe tener al menos 8 caracteres");\n    if (!/[A-Z]/.test(password)) errors.push("Debe contener al menos una mayúscula");\n    if (!/[0-9]/.test(password)) errors.push("Debe contener al menos un número");\n    return { valid: errors.length === 0, errors };\n}\n\nmodule.exports = { validatePassword };',
                    font: 'Consolas', size: 18
                })]
            }),
            new Paragraph({ text: 'Pruebas:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            ...makeTable([
                ['Contraseña válida', 'validatePassword("HolaMundo1") → valid: true, errors: []'],
                ['Rechaza sin mayúsculas', 'validatePassword("holamundo1") → error: "Debe contener al menos una mayúscula"'],
                ['Rechaza sin números', 'validatePassword("HolaMundo") → error: "Debe contener al menos un número"'],
                ['Rechaza longitud menor a 8', 'validatePassword("Ho1") → error: "Debe tener al menos 8 caracteres"'],
                ['Múltiples errores juntos', 'validatePassword("a") → 3 errores'],
            ]),

            // 3. USER MANAGER
            new Paragraph({ text: '3. Gestor de Usuarios', heading: HeadingLevel.HEADING_1, spacing: { before: 400 } }),
            new Paragraph({ children: [new TextRun({ text: 'Archivo: ', bold: true }), new TextRun({ text: 'userManager.js' })] }),
            new Paragraph({ text: 'Funciones:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            ...bulletItems(['agregarUsuario(nombre) — Agrega un nuevo usuario', 'buscarUsuario(termino) — Busca por ID o nombre', 'eliminarUsuario(id) — Elimina un usuario por ID', 'obtenerUsuarios() — Devuelve la lista completa']),
            new Paragraph({ text: 'Código:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            new Paragraph({
                spacing: { before: 100 },
                indent: { left: 400 },
                children: [new TextRun({
                    text: 'function agregarUsuario(nombre) {\n    if (!nombre || typeof nombre !== "string")\n        return { error: "Nombre inválido" };\n    const id = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;\n    const nuevo = { id, nombre };\n    usuarios.push(nuevo);\n    return nuevo;\n}\n\nfunction buscarUsuario(termino) {\n    if (typeof termino === "number")\n        return usuarios.find(u => u.id === termino) || null;\n    return usuarios.find(u => u.nombre.toLowerCase() === termino.toLowerCase()) || null;\n}\n\nfunction eliminarUsuario(id) {\n    const index = usuarios.findIndex(u => u.id === id);\n    if (index === -1) return { error: "Usuario no encontrado" };\n    return usuarios.splice(index, 1)[0];\n}\n\nfunction obtenerUsuarios() { return [...usuarios]; }',
                    font: 'Consolas', size: 16
                })]
            }),
            new Paragraph({ text: 'Pruebas:', heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
            ...makeTable([
                ['Agregar usuario correctamente', 'agregarUsuario("Carlos") → { id: 3, nombre: "Carlos" }'],
                ['Agregar nombre inválido', 'agregarUsuario("") → { error: "Nombre inválido" }'],
                ['Buscar usuario por ID', 'buscarUsuario(1) → { id: 1, nombre: "Ana" }'],
                ['Buscar usuario por nombre', 'buscarUsuario("Luis") → { id: 2, nombre: "Luis" }'],
                ['Buscar inexistente devuelve null', 'buscarUsuario(999) → null'],
                ['Eliminar usuario existente', 'eliminarUsuario(1) → { id: 1, nombre: "Ana" }'],
                ['Eliminar inexistente error', 'eliminarUsuario(999) → { error: "Usuario no encontrado" }'],
            ]),

            // RESULT
            new Paragraph({ text: 'Resultado de la ejecución', heading: HeadingLevel.HEADING_1, spacing: { before: 400 } }),
            new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200 }, children: [new TextRun({ text: '✓ 18 tests passed, 0 failed', bold: true, size: 28, color: '2E7D32' })] }),
            new Paragraph({ spacing: { before: 100 }, children: [new TextRun({ text: '✓ Conversor de Temperatura: 6/6 tests', size: 20 })] }),
            new Paragraph({ children: [new TextRun({ text: '✓ Validador de Contraseña: 5/5 tests', size: 20 })] }),
            new Paragraph({ children: [new TextRun({ text: '✓ Gestor de Usuarios: 7/7 tests', size: 20 })] }),
        ]
    }]
});

function makeTable(rows) {
    const headerRow = new TableRow({
        tableHeader: true,
        children: [
            new TableCell({ width: { size: 5000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: 'Prueba', bold: true, size: 20 })] })], shading: { fill: 'D9E2F3' } }),
            new TableCell({ width: { size: 8000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: 'Descripción', bold: true, size: 20 })] })], shading: { fill: 'D9E2F3' } }),
        ]
    });
    const dataRows = rows.map(([test, desc]) =>
        new TableRow({
            children: [
                new TableCell({ width: { size: 5000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: test, size: 18 })] })] }),
                new TableCell({ width: { size: 8000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: desc, size: 18 })] })] }),
            ]
        })
    );
    return [new Table({ rows: [headerRow, ...dataRows], width: { size: 100, type: WidthType.PERCENTAGE } })];
}

function bulletItems(items) {
    return items.map(item =>
        new Paragraph({ spacing: { before: 60, after: 60 }, indent: { left: 400 }, children: [new TextRun({ text: `•  ${item}`, size: 20 })] })
    );
}

(async () => {
    try {
        const buffer = await Packer.toBuffer(doc);
        const outPath = 'C:\\Users\\dorad\\OneDrive\\Documentos\\ejercicios test\\Proyecto_Tests.docx';
        fs.writeFileSync(outPath, buffer);
        console.log('OK: ' + outPath);
    } catch (e) {
        console.error('Error:', e.message);
    }
})();
