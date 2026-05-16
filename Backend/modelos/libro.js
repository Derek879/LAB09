var mongoose = require("mongoose");

module.exports = mongoose.model("Libro", {
    titulo: String,
    autor: String,
    editorial: String,
    categoria: String,
    anio: Number,
    isbn: String,
    stock: Number,
    estado: String
});