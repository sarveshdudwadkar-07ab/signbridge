app.controller("QuizController", function($scope, alphabetData){

    $scope.score = 0;
    $scope.currentQuestion = {};
    $scope.options = [];

    function generateQuestion(){
        var random = Math.floor(Math.random() * alphabetData.length);
        $scope.currentQuestion = alphabetData[random];

        $scope.options = [ $scope.currentQuestion.letter ];

        while($scope.options.length < 4){
            var rand = alphabetData[Math.floor(Math.random() * alphabetData.length)].letter;
            if(!$scope.options.includes(rand)){
                $scope.options.push(rand);
            }
        }

        $scope.options.sort();
    }

    $scope.checkAnswer = function(option){
        if(option === $scope.currentQuestion.letter){
            $scope.score++;
            localStorage.setItem("score", $scope.score);
        }
        generateQuestion();
    };

    generateQuestion();
});
