let skills_area = document.querySelector(".frontend-skills")
let skills_area_backend = document.querySelector(".backend-skills")
let skills_area_database = document.querySelector(".database-skills")
let skills_area_tools = document.querySelector(".tools-skills")
let experience_area = document.querySelector(".all-experiences")
let call_action = document.querySelector(".call_action")


document.querySelector(".year").innerHTML = new Date().getFullYear()
document.querySelector(".contact-btn").addEventListener("click", function(){
    document.querySelector(".contact-me").scrollIntoView({
        behavior: "smooth"
    })
})


frontend.forEach(function(project){
     let frontend_card = `  <small class = "frontend-card">
                    <img src="${project.image}" width = "50" alt="">
                    <b>${project.name}</b>
                </small>`

            skills_area.innerHTML += frontend_card
})


backend.forEach(function(project){
    let backend_card = ` <small class = "backend-card">
                   <img src="${project.image}" width = "50" alt="">
                   <b>${project.name}</b>
                </small>
                `

            skills_area_backend.innerHTML += backend_card
})

databases.forEach(function(project){
  let database_card = ` <small class = "database-card">
                  <img src="${project.image}" width = "50" alt="">
                   <b>${project.name}</b>
                </small>`
                skills_area_database.innerHTML += database_card

})

tools.forEach(function(project){
    let tools_card = ` <small class = "tools-card">
                  <img src="${project.image}" width = "50" alt="">
                   <b>${project.name}</b>
                </small>`

            skills_area_tools.innerHTML += tools_card
})

experience.forEach(function(project){
    let experience_card = `  <small>
                      <span>
                    <img src="${project.img}" width = "30" alt="">
                    <b>${project.name}</b>
                </span>
                <h2>${project.program}</h2>
                <p class = "duration">${project.duration}</p>
                <p class = "p">${project.about}</p>
                </small>
             `

                experience_area.innerHTML += experience_card
})

const menu_btn = document.querySelector(".menu-btn")
menu_btn.addEventListener('click', show_navbar)
call_action.addEventListener('click', show_navbar)


function show_navbar(){
       document.querySelector("nav").classList.toggle("show-nav")
       menu_btn.classList.toggle("change-bg")
}
document.addEventListener("DOMContentLoaded", function () {

    const animatedElements = document.querySelectorAll(".scroll-animation");

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");

                // Stop watching this element
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.1
    });

    animatedElements.forEach((element) => {
        observer.observe(element);
    });

});