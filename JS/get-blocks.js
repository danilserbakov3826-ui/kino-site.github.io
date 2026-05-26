fetch("header.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".header-placeholder").outerHTML = data
    
        const burger = document.querySelector(".header__menu-burger")
        const menuList = document.querySelector(".header__menu-list")
   
        burger.addEventListener("click", function(){
        menuList.classList.toggle("menu-list--active")
        })
})
fetch("subscribe.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".subscribe__placeholder").outerHTML = data
})
fetch("footer.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".footer__placeholder").outerHTML = data

     const name = document.querySelector("#name")
const email = document.querySelector("#email")
const btn = document.querySelector(".subscribe__form-btn")

btn.addEventListener("click", function(event){
    event.preventDefault()

    if (!name.value.trim()){
        name.style.border = "1px solid #e10f00"
        name.style.boxShadow = "0px 0px 8px 1px red"
        return
    }
    name.style.border = "1px solid #131313"
    name.style.boxShadow = "none"

    if(!email.value.trim()){
        email.style.border = "1px solid #e10f00"
        email.style.boxShadow = "0px 0px 8px 1px red"
        return
    }
    email.style.border = "1px solid #131313"
    email.style.boxShadow = "none"


    alert(`Вы подписались на рассылку! Ваше имя ${name.value} и ваша почта ${email.value}`)
    name.value = ""
    email.value = ""
})
   
})
