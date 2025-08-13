const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N",
    "O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f",
    "g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x",
    "y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@",
    "#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":"
    ,";","<",">",".","?","/"];


let PasswordEl1 = document.getElementById("password-el1")
let PasswordEl2 = document.getElementById("password-el2")
let includeSymbols = document.getElementById("include-symbols").checked

function randomize(){
    let includeSymbols = document.getElementById("include-symbols").checked
    if(includeSymbols === true){
        PasswordEl1.textContent = " "
        PasswordEl2.textContent = " "
        for (let i = 0; i < 15; i++){
            let password1 = Math.floor(Math.random()*characters.length)
            let password2 = Math.floor(Math.random()*characters.length)
            PasswordEl1.textContent += characters[password1]
            PasswordEl2.textContent += characters[password2]
    }

    } else {
        PasswordEl1.textContent = " "
        PasswordEl2.textContent = " "
        for (let i = 0; i < 15; i++){
            let password1 = Math.floor(Math.random()*62)
            let password2 = Math.floor(Math.random()*62)
            PasswordEl1.textContent += characters[password1]
            PasswordEl2.textContent += characters[password2]
    }
    }
}

//COPY ON CLICK
PasswordEl1.addEventListener("click", () =>{
    if (PasswordEl1.textContent == "" ){
            errorMsg()
        }
        else{
            navigator.clipboard.writeText(PasswordEl1.textContent);
            confirmationMsg()
        }
    }
)

PasswordEl2.addEventListener("click", () =>{
    if (PasswordEl2.textContent == "" ){
            errorMsg()
        }
        else{
            navigator.clipboard.writeText(PasswordEl2.textContent);
            confirmationMsg()
        }
    }
)

function errorMsg(){
    alert("You need to generate a password first!")
}

function confirmationMsg(){
    alert("Password copied!")
}