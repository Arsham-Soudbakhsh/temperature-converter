let btnConvert = document.querySelector(".convertButton");
let btnReset = document.querySelector(".resetButton");
let btnChange = document.querySelector(".changeButton");
let boxCon = document.querySelector("#converter")
let result = document.querySelector(".result")
let C = document.querySelector(".C")
let F = document.querySelector(".F")


//console.log(C.innerHTML);

// Converter

boxCon.addEventListener("blur",()=>{
    let show = boxCon.value
    if (show.length>0) {
        btnConvert.addEventListener("click", convert)
    
        function convert() {
            if (boxCon.placeholder==="°C") {
                let res = (show*9/5)+32
                result.innerHTML=res
            }else{
                let res2 = (show-32)*5/9
                result.innerHTML=res2
            }
            
            
            
        }
    }
    
    
})

//Reset Button

btnReset.addEventListener("click",rest)
function rest() {
    result.innerHTML=""
    boxCon.value=""
}