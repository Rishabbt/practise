// let h1=document.createElement("h1")
// h1.textContent = "hello brother"
// document.querySelector("body").prepend(h1)

// let li=document.querySelectorAll("li")
// li.forEach(function(val){
//     console.log(val.inn)
// })

// let a = document.querySelector("ul")
// let b=document.createElement("li")
// b.textContent = "Text Content"
// a.appendChild(b)

// let h3 = document.querySelector("select")
// let Device = document.querySelector("#device")
// h3.addEventListener("change", (dets) => {
//     Device.textContent = `${dets.target.value} Device Selected`
//     console.log(dets.target.value)
// })

// let h3 = document.querySelector("h3")
// window.addEventListener("keydown", (details)=>{
//     if(details.key === " " ){
//         h3.textContent = "space"
        
//     }
//     else{
//             h3.textContent = details.key 

//     }
// })

// let form = document.querySelector("form")
// let input = document.querySelectorAll("input")

// form.addEventListener("submit" , (detail) => {
//     detail.preventDefault();
// })


// let form = document.querySelector("form")
// let input = document.querySelectorAll("input")
// let main = document.querySelector("#main")

// form.addEventListener("submit", function(detail){
//     detail.preventDefault();

//     let card = document.createElement("div")
//     card.classList.add("card")

//     let profile = document.createElement("div")
//     profile.classList.add("profile")

//     let img = document.createElement("img")
//     img.setAttribute("src",input[0].value)

//     let h3 = document.createElement("h3")
//     h3.textContent = input[1].value

//     let h5 = document.createElement("h5")
//     h5.textContent = input[2].value  

//     let p = document.createElement("p")
//     p.textContent = input[3].value

//     profile.appendChild(img)
//     card.appendChild(profile)
//     card.appendChild(h3)
//     card.appendChild(h5)
//     card.appendChild(p)

//     main.appendChild(card)

//     input.forEach(function(inp){
//         if (inp.type !== "submit"){
//             inp.value = "";
//         }
//     })


 
// })

// let div = document.querySelector("#div")

// div.addEventListener("mousemove" , () =>{
//     div.style.backgroundColor = "yellow"
    
// })
// div.addEventListener("mousemove" , () =>{
//     div.style.backgroundColor = "white"
    
// })

// let div = document.querySelector("#div")
// window.addEventListener("mousemove", (data)=>{

//     div.style.bottom = data.clientY + "px"
//     div.style.right = data.clientX + "px"

// })

// let ul= document.querySelector("ul")

// ul.addEventListener("click",function(detail) {
//     detail.target.classList.toggle("lt")
// })

// let a = document.querySelector(".a")
// let b = document.querySelector(".b")
// let c = document.querySelector(".c")
// let btn = document.querySelector(".btn")

// a.addEventListener("click",() =>{
//  console.log("a click")
// }, true)
// b.addEventListener("click",() =>{
//  console.log("b click")
// })
// c.addEventListener("click",() =>{
//  console.log("c click")
// })
// btn.addEventListener("click",() =>{
//  console.log("btn click")
// })
// let input = document.querySelector("input")
// let span = document.querySelector("span")

// input.addEventListener("input",() =>{
//     span.textContent = input.value.length

// })


// function click(){
//     let click = 0;
//     return function clicked(){
//         if(click < 2){
//             click++;
//             console.log(`clicked ${click}`)
//         }
//         else{
//             console.log("Limite reached refresh for more clicking");
//         }
//     }
// }

// let last = click();
// last();
// last();
// last();

// function createToaster(config){
//     return  function(str){
//         let div = document.createElement("div");
//         div.textContent = str;
//         div.className = "inline-block bg-gray-800 text-white px-6 py-3 rounded shadow-lg pointer-events-none transition-opacity duration-300 "

//         document.querySelector(".parent").appendChild(div);
//         setTimeout(() =>{
//             document.querySelector(".parent").removeChild(div)
//         }, config.duration *1000)
//     }
// }
// let Toaster=createToaster({
//     positionX:"right",
//     positionY:"top",
//     duration:3,
//     theme:"dark",
// });
// Toaster("download done")

// let obj = {
//     name:"rishabh",
//     age:21,
//     sayMyName:function(){
//         console.log(this.name)
//     }
// }
// obj.sayMyName();

// function createCar (name,color,model,companyName){
//     this.name = name;
//     this.color = color;
//     this.model = model;
//     this.companyName = companyName;
    
// }

// createCar.prototype.write = function(text){
//     let h1 = document.createElement("h1")
//     h1.style.color = this.color
//     h1.textContent = text
//     document.body.append(h1)
// }

// let newCar = new createCar("mustand","black","Md-404","ford")
// let newCar2 = new createCar("fortuner","black","cb=525","ford")

// console.log(newCar,newCar2)

(Math.floor(Math.random()*10))