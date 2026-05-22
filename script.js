// QUIZ

function checkAnswer(correct){

  const result =
  document.getElementById("quiz-result");

  if(correct){
    result.innerHTML =
    "✅ Correct! Red means STOP.";
    result.style.color = "lightgreen";
  }

  else{
    result.innerHTML =
    "❌ Incorrect. Try again.";
    result.style.color = "red";
  }

}

// COUNTER ANIMATION

function animateValue(id, start, end, duration){

  let range = end - start;

  let current = start;

  let increment = end > start ? 1 : -1;

  let stepTime =
  Math.abs(Math.floor(duration / range));

  let obj = document.getElementById(id);

  let timer = setInterval(function(){

    current += increment;

    obj.innerHTML = current;

    if(current == end){
      clearInterval(timer);
    }

  }, stepTime);

}

animateValue("users",0,2000,3000);
animateValue("tests",0,5000,3000);
animateValue("pass",0,95,3000);

// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

  anchor.addEventListener('click',
  function(e){

    e.preventDefault();

    document.querySelector(
      this.getAttribute('href')
    ).scrollIntoView({
      behavior:'smooth'
    });

  });

});
