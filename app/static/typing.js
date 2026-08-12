const typing_element = document.querySelector("#typing")
const typing_element_mobile = document.querySelector("#typing_mobile")

const words = [
    "Full Stack Web Developer",
    "A Software Developer ",
    "A Python Developer",
    "Hire me for your Project"
]

let wordIndex= 0;
let letterIndex = 0;
let current_word = ""
let isDeleting = false // flag 


function typingEffect(){
           current_word = words[wordIndex]
           if( isDeleting){
                 typing_element .innerHTML = current_word.substring(0,  letterIndex--)
                 typing_element_mobile .innerHTML = current_word.substring(0,  letterIndex--)
           }else{
              typing_element.innerHTML = current_word.substring(0, letterIndex++)
              typing_element_mobile.innerHTML = current_word.substring(0, letterIndex++)
           }

           if(!isDeleting && letterIndex > current_word.length){
                   isDeleting = true
                   setTimeout(typingEffect, 1000)
                   return
           }

           if(isDeleting && letterIndex===0){
               isDeleting = false
               wordIndex = (wordIndex + 1) % words.length
           }

           setTimeout(typingEffect, isDeleting ? 50: 100)
}

typingEffect()
