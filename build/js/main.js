const init = ()=>{
    const a = document.getElementById("hambuger")
    const b = document.getElementById("mobile-menu")
    const toggle = ()=>{
        b.classList.toggle('hidden')
        b.classList.toggle('flex')
    }
    a.addEventListener('click',toggle)
    b.addEventListener('click',toggle)
}
document.addEventListener('DOMContentLoaded',init)