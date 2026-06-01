import request from 'supertest';
import mongoose from 'mongoose';
import app from './app.js';

beforeAll(async () => {
  await mongoose.connection.dropDatabase();
});

describe('Pruebas de la API de productos', () => {
  // --- POST /api/productos ---
  describe('POST /api/productos', () => {
    test('Debe crear un producto correctamente', async () => {
      const nuevoProducto = {
        codigo: 101,
        nombre: 'Camisa',
        precio: 25.99,
        categoria: 'Ropa'
      };
      const res = await request(app)
        .post('/api/productos')
        .send(nuevoProducto);

      expect(res.statusCode).toBe(201);
      expect(res.body.codigo).toBe(101);
      expect(res.body.nombre).toBe('Camisa');
      expect(res.body.precio).toBe(25.99);
      expect(res.body.categoria).toBe('Ropa');
    });

    test('Debe devolver 400 si falta un campo requerido', async () => {
      const productoIncompleto = {
        codigo: 102,
        nombre: 'Zapatos'
        // faltan precio y categoria
      };
      const res = await request(app)
        .post('/api/productos')
        .send(productoIncompleto);

      expect(res.statusCode).toBe(400);
      expect(res.body.error).toBeDefined();
    });

    test('Debe devolver 400 si el código ya existe (único)', async () => {
      const producto = {
        codigo: 103,
        nombre: 'Laptop',
        precio: 1200,
        categoria: 'Electrodomestico'
      };
      await request(app).post('/api/productos').send(producto);
      const res = await request(app).post('/api/productos').send(producto);

      expect(res.statusCode).toBe(400);
      expect(res.body.error).toContain('duplicate');
    });
  });

  // --- GET /api/productos ---
  describe('GET /api/productos', () => {
    test('Debe retornar un arreglo de productos', async () => {
      // Crear un producto de prueba
      await request(app).post('/api/productos').send({
        codigo: 201,
        nombre: 'Pantalón',
        precio: 35,
        categoria: 'Ropa'
      });

      const res = await request(app).get('/api/productos');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });

  // --- GET /api/productos/:id ---
  describe('GET /api/productos/:id', () => {
    let productId;

    beforeAll(async () => {
      // Crear un producto para obtener su ID
      const res = await request(app).post('/api/productos').send({
        codigo: 301,
        nombre: 'Televisor',
        precio: 300,
        categoria: 'Electrodomestico'
      });
      productId = res.body._id;
    });

    test('Debe retornar el producto si existe', async () => {
      const res = await request(app).get(`/api/productos/${productId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.nombre).toBe('Televisor');
    });

    test('Debe retornar 404 si el producto no existe', async () => {
      const idFalso = '60f7b5b5b5b5b5b5b5b5b5b5'; // ObjectId válido pero inexistente
      const res = await request(app).get(`/api/productos/${idFalso}`);
      expect(res.statusCode).toBe(404);
      expect(res.body.error).toBe('Producto no encontrado');
    });
  });

  // --- PUT /api/productos/:id ---
  describe('PUT /api/productos/:id', () => {
    let productId;

    beforeAll(async () => {
      const res = await request(app).post('/api/productos').send({
        codigo: 401,
        nombre: 'Ventilador',
        precio: 45,
        categoria: 'Electrodomestico'
      });
      productId = res.body._id;
    });

    test('Debe actualizar un producto existente', async () => {
      const actualizacion = { nombre: 'Ventilador de pie', precio: 55 };
      const res = await request(app)
        .put(`/api/productos/${productId}`)
        .send(actualizacion);

      expect(res.statusCode).toBe(200);
      expect(res.body.mensaje).toBe('Producto Actualizado');
      expect(res.body.producto.nombre).toBe('Ventilador de pie');
      expect(res.body.producto.precio).toBe(55);
    });

    test('Debe retornar 404 si el producto no existe', async () => {
      const idFalso = '60f7b5b5b5b5b5b5b5b5b5b5';
      const res = await request(app)
        .put(`/api/productos/${idFalso}`)
        .send({ nombre: 'Nuevo' });
      expect(res.statusCode).toBe(404);
      expect(res.body.error).toBe('Producto no encontrado');
    });
  });

  // --- DELETE /api/productos/:id ---
  describe('DELETE /api/productos/:id', () => {
    let productId;

    beforeAll(async () => {
      const res = await request(app).post('/api/productos').send({
        codigo: 501,
        nombre: 'Reloj',
        precio: 75,
        categoria: 'Calzado'
      });
      productId = res.body._id;
    });

    test('Debe eliminar un producto existente', async () => {
      const res = await request(app).delete(`/api/productos/${productId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.mensaje).toBe('Producto eliminado');

      // Verificar que ya no existe
      const getRes = await request(app).get(`/api/productos/${productId}`);
      expect(getRes.statusCode).toBe(404);
    });

    test('Debe retornar 404 si el producto no existe', async () => {
      const idFalso = '60f7b5b5b5b5b5b5b5b5b5b5';
      const res = await request(app).delete(`/api/productos/${idFalso}`);
      expect(res.statusCode).toBe(404);
      expect(res.body.error).toBe('Producto no encontrado');
    });
  });
});