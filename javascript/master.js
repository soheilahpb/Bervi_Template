let _main = document.getElementById("main")
let _scroll = document.getElementById("scroll")
let greens = document.getElementById("greens")
let _giftCard = document.getElementById('gift_card')
let _logo = document.getElementById("logo")
let _h3 = document.getElementById("logo_h3")
let _ps = document.querySelectorAll("#second_row>p")
let fig1 = document.querySelector(".second>.row:nth-of-type(2)>figure:nth-of-type(1)")
let fig3 = document.querySelector(".second>.row:nth-of-type(2)>figure:nth-of-type(3)")
let _table = document.querySelector(".second>.row:nth-of-type(3)>span>a")
let sec = document.getElementsByClassName('third')[0]
let image = document.querySelector('.third>img')
let secofftop = sec.offsetTop
let main = document.getElementById('main')
let mainHeight = main.clientHeight
let _supra = document.getElementById("supra")
let pome = document.getElementById("pome")
let takeHome = document.getElementById("take_home")
let weDeliver = document.getElementById("weDeliver")
let subscribe = document.getElementById("subscribe")


console.log(secofftop);



setTimeout(() => {    
    _giftCard.style.left = 0
    _giftCard.style.opacity = 1
    _logo.style.right = 0
    _h3.style.right = 0
}, 500);

_table.addEventListener('click' , (e)=>{
    e.preventDefault()
})
document.getElementById("shop").addEventListener('click' , (e)=>{
    e.preventDefault()
})
document.getElementById("subscribe").addEventListener('click' , (e)=>{
    e.preventDefault()
})

_main.addEventListener('scroll' , (e)=>{
    _scroll.innerHTML = e.target.scrollTop
    let st  = e.target.scrollTop
    
    if(st>=320){
        // setTimeout(() => {
            greens.style.opacity = 1 
            _ps[0].style.left = 0
            _ps[0].style.opacity = 1
            _ps[1].style.left = 0
            _ps[1].style.opacity = 1
        // }, 300);
    }
    if (st>=750) {
        fig1.style.opacity=1
        fig3.style.opacity=1
    }
    if (st>2650) {
        _supra.style.transform = "scale(1)"
        _supra.style.opacity = 1
    }
    if(st>3200){
        takeHome.style.left =0
        takeHome.style.opacity =1
        weDeliver.style.left =0
        weDeliver.style.opacity =1

    }
    if (st>3730) {
        pome.style.opacity = 1
        pome.style.right = (-30)+'%'

    }
    
    
})
console.log(secofftop - mainHeight);
console.log(secofftop);

