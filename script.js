var CURRENT_NUMBER = 2 

function navigate(n) {

    let c = document.getElementById("content").children
    let m = document.getElementById("menu-btns").children
    if (CURRENT_NUMBER !== null) {
        c[CURRENT_NUMBER].classList.remove("selected")
        m[CURRENT_NUMBER].classList.remove("selected")
    }

    c[n].classList.add("selected")
    m[n].classList.add("selected")

    CURRENT_NUMBER = n 
}
let c = document.getElementById("menu-btns").children

for (let i =0; i < c.length; i++) {
    c[i].onclick = ()=>{
        navigate(i)
    }
}
