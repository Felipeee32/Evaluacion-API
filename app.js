const express = require('express');
const db = require('./db');

const app = express();
const port = 3000;

app.use(express.json());

/* =========================
   CLIENTES_WEB
========================= */

// GET TODOS
app.get('/clientes', async (req, res) => {

    try {

        const [rows] = await db.query(
            'SELECT * FROM clientes_web'
        );

        res.json(rows);

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// GET POR ID
app.get('/clientes/:id', async (req, res) => {

    try {

        const id = req.params.id;

        const query =
            'SELECT * FROM clientes_web WHERE id = ?';

        const [rows] =
            await db.query(query, [id]);

        res.json(rows[0]);

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// POST
app.post('/clientes', async (req, res) => {

    const {
        nombre,
        apellido,
        email,
        telefono,
        fecha_registro,
        activo
    } = req.body;

    if (!nombre || !apellido || !email) {

        return res.status(400).json({
            error: 'Faltan campos obligatorios'
        });

    }

    try {

        const query = `
            INSERT INTO clientes_web
            (nombre, apellido, email, telefono, fecha_registro, activo)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const [result] =
            await db.query(query, [
                nombre,
                apellido,
                email,
                telefono,
                fecha_registro,
                activo
            ]);

        res.status(201).json({
            mensaje: 'Cliente creado',
            id: result.insertId
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// PUT
app.put('/clientes/:id', async (req, res) => {

    const id = req.params.id;

    const {
        nombre,
        apellido,
        email,
        telefono,
        fecha_registro,
        activo
    } = req.body;

    try {

        const query = `
            UPDATE clientes_web
            SET nombre=?,
                apellido=?,
                email=?,
                telefono=?,
                fecha_registro=?,
                activo=?
            WHERE id=?
        `;

        await db.query(query, [
            nombre,
            apellido,
            email,
            telefono,
            fecha_registro,
            activo,
            id
        ]);

        res.json({
            mensaje: 'Cliente actualizado'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// DELETE
app.delete('/clientes/:id', async (req, res) => {

    const id = req.params.id;

    try {

        const query =
            'DELETE FROM clientes_web WHERE id=?';

        await db.query(query, [id]);

        res.json({
            mensaje: 'Cliente eliminado'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

/* =========================
   PRODUCTOS_TIENDA
========================= */

// GET TODOS
app.get('/productos', async (req, res) => {

    try {

        const [rows] = await db.query(
            'SELECT * FROM productos_tienda'
        );

        res.json(rows);

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// GET POR ID
app.get('/productos/:id', async (req, res) => {

    try {

        const id = req.params.id;

        const query =
            'SELECT * FROM productos_tienda WHERE id = ?';

        const [rows] =
            await db.query(query, [id]);

        res.json(rows[0]);

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// POST
app.post('/productos', async (req, res) => {

    const {
        nombre,
        descripcion,
        precio,
        stock,
        categoria_texto,
        disponible
    } = req.body;

    try {

        const query = `
            INSERT INTO productos_tienda
            (nombre, descripcion, precio, stock, categoria_texto, disponible)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const [result] =
            await db.query(query, [
                nombre,
                descripcion,
                precio,
                stock,
                categoria_texto,
                disponible
            ]);

        res.status(201).json({
            mensaje: 'Producto creado',
            id: result.insertId
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// PUT
app.put('/productos/:id', async (req, res) => {

    const id = req.params.id;

    const {
        nombre,
        descripcion,
        precio,
        stock,
        categoria_texto,
        disponible
    } = req.body;

    try {

        const query = `
            UPDATE productos_tienda
            SET nombre=?,
                descripcion=?,
                precio=?,
                stock=?,
                categoria_texto=?,
                disponible=?
            WHERE id=?
        `;

        await db.query(query, [
            nombre,
            descripcion,
            precio,
            stock,
            categoria_texto,
            disponible,
            id
        ]);

        res.json({
            mensaje: 'Producto actualizado'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// DELETE
app.delete('/productos/:id', async (req, res) => {

    const id = req.params.id;

    try {

        const query =
            'DELETE FROM productos_tienda WHERE id=?';

        await db.query(query, [id]);

        res.json({
            mensaje: 'Producto eliminado'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

app.listen(port, () => {

    console.log(`Servidor corriendo en puerto ${port}`);

});