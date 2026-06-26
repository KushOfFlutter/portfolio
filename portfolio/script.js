window.onload = () => {

document.getElementById("loader")
.style.display = "none";

};

AOS.init({
duration:1000,
once:true
});

const words = [
"Sheriffdeen Ayodeji (KushOfFlutter)",
"A Mobile App Developer",
"Experienced With Flutter",
"A JS.React Developer",
"A Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;

const typing =
document.getElementById("typing");

function typeEffect(){

if(charIndex < words[wordIndex].length){

typing.textContent +=
words[wordIndex].charAt(charIndex);

charIndex++;

setTimeout(typeEffect,100);

}else{

setTimeout(eraseEffect,1500);

}

}

function eraseEffect(){

if(charIndex > 0){

typing.textContent =
words[wordIndex].substring(
0,
charIndex - 1
);

charIndex--;

setTimeout(eraseEffect,50);

}else{

wordIndex++;

if(wordIndex >= words.length){

wordIndex = 0;

}

setTimeout(typeEffect,200);

}

}

typeEffect();

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.querySelector("nav ul");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick = ()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

};

const form =
document.getElementById("feedbackForm");

const message =
document.getElementById("message");

form.addEventListener("submit",(e)=>{

e.preventDefault();

message.innerText =
"Thank you for your feedback!";

form.reset();

});

fetch("https://api.github.com/users/KushOfFlutter")
.then(res => res.json())
.then(data => {

document.getElementById("githubData").innerHTML = `
<img src="${data.avatar_url}" width="120">

<h3>${data.name}</h3>

<p>${data.bio || ""}</p>

<p>Followers: ${data.followers}</p>

<a
href="https://github.com/KushOfFlutter"
target="_blank"
class="btn"
>
Visit GitHub
</a>
`;

});