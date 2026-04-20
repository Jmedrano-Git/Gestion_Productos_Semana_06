import Producto from "../models/Producto.js";

export const crearProducto = async (req, res) => {
    try {
        const producto = await Producto.create(req.body);
        return res.status(201).json({
            ok: true,
            data: producto
        });
    } catch (error) {
        // Error de validación
        return res.status(400).json({
            ok: false,
            mensaje: error.message
        });
    }
};

// LISTAR PRODUCTOS (Con Retos: Filtro, Paginación, Orden y Búsqueda)
export const obtenerProductos = async (req, res) => {
    try {
        const { page = 1, limit = 5, categoria, sort, buscar } = req.query;
        const query = {};

        // Búsqueda por nombre
        if (buscar) {
            query.nombre = { $regex: buscar, $options: "i" }; // "i" para que no importe mayúsculas/minúsculas
        }

        // Filtro por categoría
        if (categoria) {
            query.categoria = Number(categoria);
        }

        // Ordenamiento por precio 
        // Si mandan ?sort=desc ordena de mayor a menor, sino de menor a mayor
        const ordenarPorPrecio = sort === "desc" ? -1 : 1;

        const productos = await Producto.find(query)
            .sort({ precio: ordenarPorPrecio })
            .skip((Number(page) - 1) * Number(limit)) // 📄 Paginación [cite: 112, 265]
            .limit(Number(limit));

        return res.json({
            ok: true,
            totalEnPagina: productos.length,
            data: productos
        });
    } catch (error) {
        // Error del servidor -> 500 
        return res.status(500).json({
            ok: false,
            mensaje: "Error interno del servidor"
        });
    }
};

// 3. OBTENER POR ID
export const obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        
        // Recurso no encontrado -> 404 
        if (!producto) {
            return res.status(404).json({
                ok: false,
                mensaje: "Producto no encontrado"
            });
        }

        return res.json({
            ok: true,
            data: producto
        });
    } catch (error) {
        // ID inválido -> 400 
        return res.status(400).json({
            ok: false,
            mensaje: "El ID proporcionado no es válido"
        });
    }
};

// 4. ACTUALIZAR PRODUCTO
export const actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true } // Para que devuelva el nuevo y valide
        );

        if (!producto) {
            return res.status(404).json({
                ok: false,
                mensaje: "Producto no encontrado para actualizar"
            });
        }

        return res.json({
            ok: true,
            data: producto
        });
    } catch (error) {
        return res.status(400).json({
            ok: false,
            mensaje: error.message
        });
    }
};

// 5. ELIMINAR PRODUCTO
export const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);

        if (!producto) {
            return res.status(404).json({
                ok: false,
                mensaje: "No se encontró el producto para eliminar"
            });
        }

        return res.json({
            ok: true,
            mensaje: "Producto eliminado correctamente"
        });
    } catch (error) {
        return res.status(400).json({
            ok: false,
            mensaje: "ID inválido para eliminación"
        });
    }
};