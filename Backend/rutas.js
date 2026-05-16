var Controlador = require("./controlador");
var mainDir = "";

module.exports = {

    principal: function(app) {

        app.get("/api/libros", Controlador.getLibros);

        app.post("/api/libro", Controlador.setLibro);

        app.put("/api/libro/:libro_id", Controlador.updateLibro);

        app.delete("/api/libro/:libro_id", Controlador.deleteLibro);

        app.use(function(req, res) {
            res.sendFile(mainDir + "/angular/index.html");
        });

    },

    iniciar: function(main) {
        mainDir = main;
    }

};