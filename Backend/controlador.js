var Libro = require("./modelos/libro");

exports.getLibros = async function(req, res) {
    try {
        const libros = await Libro.find({});
        res.json(libros);
    } catch(err) {
        res.send(err);
    }
};

exports.setLibro = async function(req, res) {
    try {
        await Libro.create({
            titulo: req.body.titulo,
            autor: req.body.autor,
            editorial: req.body.editorial,
            categoria: req.body.categoria,
            anio: req.body.anio,
            isbn: req.body.isbn,
            stock: req.body.stock,
            estado: req.body.estado
        });

        const libros = await Libro.find({});
        res.json(libros);
    } catch(err) {
        res.send(err);
    }
};

exports.updateLibro = async function(req, res) {
    try {
        await Libro.updateOne(
            { _id: req.params.libro_id },
            {
                titulo: req.body.titulo,
                autor: req.body.autor,
                editorial: req.body.editorial,
                categoria: req.body.categoria,
                anio: req.body.anio,
                isbn: req.body.isbn,
                stock: req.body.stock,
                estado: req.body.estado
            }
        );

        const libros = await Libro.find({});
        res.json(libros);
    } catch(err) {
        res.send(err);
    }
};

exports.deleteLibro = async function(req, res) {
    try {
        await Libro.deleteOne({ _id: req.params.libro_id });

        const libros = await Libro.find({});
        res.json(libros);
    } catch(err) {
        res.send(err);
    }
};