app.controller("ConverterController", function($scope, alphabetData){

    $scope.converted = [];

    $scope.convertText = function(){

        $scope.converted = [];

        if(!$scope.inputText) return;

        // Convert everything to uppercase
        var text = $scope.inputText.toUpperCase();

        // Remove extra spaces
        text = text.trim();

        for(var i = 0; i < text.length; i++){

            var char = text[i];

            // Skip spaces
            if(char === " ") continue;

            // Find matching letter
            for(var j = 0; j < alphabetData.length; j++){
                if(alphabetData[j].letter === char){
                    $scope.converted.push(alphabetData[j]);
                    break;
                }
            }
        }
    };
});
