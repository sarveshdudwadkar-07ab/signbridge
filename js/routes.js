app.config(function($routeProvider) {
    $routeProvider
    .when("/", {
        templateUrl: "views/home.html"
    })
    .when("/alphabet", {
        templateUrl: "views/alphabet.html",
        controller: "AlphabetController"
    })
    .when("/converter", {
        templateUrl: "views/converter.html",
        controller: "ConverterController"
    })
    .when("/quiz", {
        templateUrl: "views/quiz.html",
        controller: "QuizController"
    })
    .otherwise({
        redirectTo: "/"
    });
});
