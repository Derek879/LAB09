angular.module("MainApp", []);

function controladorPrincipal($scope, $http) {

    $scope.libros = [];
    $scope.newLibro = {};
    $scope.selected = false;

    $http.get("/api/libros").success(function(data) {
        $scope.libros = data;
    }).error(function(data) {
        console.log("Error: " + data);
    });

    $scope.registrarLibro = function() {
        $http.post("/api/libro", $scope.newLibro)
            .success(function(data) {
                $scope.newLibro = {};
                $scope.libros = data;
            })
            .error(function(data) {
                console.log("Error: " + data);
            });
    };

    $scope.selectLibro = function(libro) {
        $scope.newLibro = angular.copy(libro);
        $scope.selected = true;
    };

    $scope.modificarLibro = function() {
        $http.put("/api/libro/" + $scope.newLibro._id, $scope.newLibro)
            .success(function(data) {
                $scope.newLibro = {};
                $scope.libros = data;
                $scope.selected = false;
            })
            .error(function(data) {
                console.log("Error: " + data);
            });
    };

    $scope.eliminarLibro = function() {
        $http.delete("/api/libro/" + $scope.newLibro._id)
            .success(function(data) {
                $scope.newLibro = {};
                $scope.libros = data;
                $scope.selected = false;
            })
            .error(function(data) {
                console.log("Error: " + data);
            });
    };
}