;
(function () {
    var namee = prompt("Enter your name: ");
    var password = parseInt(prompt("Enter your password: "));
    if (namee === "khaled" && password === 123) {
        var num = parseInt(prompt("Enter a number of questions: "));
        console.log(num);
        var correctAnswers = 0;
        for (var i = 0; i < num; i++) {
            var answer = parseInt(prompt("Question" + (i + 1) + " problem: what is  ".concat(i + 1, "+ ").concat(i + 2, "?")));
            if (answer === (i + 1) + (i + 2)) {
                console.log("Correct");
                correctAnswers++;
            }
            else {
                console.log("Incorrect");
            }
        }
        alert("You answered   ".concat(correctAnswers, " / ").concat(num));
    }
    else {
        console.log("Invalid credentials");
        alert("Invalid credentials please try again");
    }
})();
