var express = require("express");
var app = express();
var bodyparser = require("body-parser");
var mongoose = require("mongoose");
var rutas = require("./Backend/rutas");

mongoose.connect("mongodb://127.0.0.1:27017/LAAB09");

app.use(express.static(__dirname + "/angular"));
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({ extended: true }));

rutas.iniciar(__dirname);
rutas.principal(app);

app.listen(3000);
console.log("Escuchando en el puerto 3000");