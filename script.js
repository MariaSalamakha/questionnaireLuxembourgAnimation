const button = document.querySelector('.btn');
button.addEventListener('click', result);
const par = document.querySelector('#points');


function result(e) {
    e.preventDefault();
    let points = 0;
    if (document.querySelector('#answerOne').checked) {
        points ++;
    }
    if (document.querySelector('#answerTwo').checked) {
        points ++;
    }
    if (document.querySelector('#answerThree').checked) {
        points ++;
    }
    if (document.querySelector('#answerFour').checked) {
        points ++;
    }
    if (document.querySelector('#answerFive').checked) {
        points ++;
    }
    par.textContent = "Your points:" + points;
}
gsap.to ("h1", {
    text: "Quiz: How much do you know about Luxembourg?",
    duration: 3,
    repeat: -1,
    repeatDelay: 2,
    ease: "power1.in",
    delay: 2,
    yoyo: true,
})
gsap.to (".btn", {scale: 1.3, duraion: 2, delay: 5})