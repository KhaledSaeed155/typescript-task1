
;(
    () => {
let namee:string = prompt("Enter your name: ")!;
let password:number = parseInt(prompt("Enter your password: ")!);


if (namee === "khaled" && password === 123) {
   let num:number = parseInt(prompt("Enter a number of questions: ")!)!;
   console.log(num);
   let correctAnswers = 0;
   for (let i = 0; i < num; i++) {
    let answer:number = parseInt(prompt("Question" + (i + 1) + ` problem: what is  ${i+1}+ ${i+2}?`)!);

    if (answer === (i+1) + (i+2)) {
        console.log("Correct");
        correctAnswers++;
    } else {
        console.log("Incorrect");
    }
    
   }
alert(`You answered   ${correctAnswers} / ${num}` );




} else {
    console.log("Invalid credentials");
    alert("Invalid credentials please try again");
}
})();

