let guessed = Math.floor(Math.random() * 10);
const attemptnum= document.querySelector('.attempts')
let attepms = 0;

const submitBtn=document.getElementById("summit");

    submitBtn.addEventListener('click', function (){
    const guess= document.getElementById('second').value;
    attepms++;
    if (guess == guessed){
       document.getElementById("massage").innerHTML = "Congratulations you guessed right";
    } else if(guess < guessed){
        document.getElementById("massage").innerHTML="Try a higher number the number you guessed is low ";
    } else if(guess > guessed){
        document.getElementById("massage").innerHTML="The number you guessed is high try a lower number";
    };
    attemptnum.innerHTML=`Attempted ${attepms} times `
    let Max=10
    if (guess>Max) {
       document.getElementById("massage").innerHTML = "Number is above range";  
    }
});

 