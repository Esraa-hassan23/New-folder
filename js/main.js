let togg=document.getElementById('my-toggle');
let ul =document.getElementById('my-ul');
let myclose =document.getElementById('my-close');
togg.addEventListener('click',function(){
ul.classList.remove("hidden");
myclose.classList.remove('hidden');
togg.classList.add('hidden');

})

myclose.addEventListener('click',function(){
   ul.classList.add("hidden");
myclose.classList.add('hidden');
togg.classList.remove('hidden');
})


let input=document.getElementById('my-input');
let slide=document.getElementById('slide');

input.addEventListener('focus',function(){
    slide.classList.remove('hidden');
    input.setAttribute('placeholder',' ');
})

input.addEventListener('blur',function(){
    slide.classList.add('hidden');
    input.setAttribute('placeholder',"enter your email");
})


