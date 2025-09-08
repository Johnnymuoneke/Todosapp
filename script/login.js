const userName_input= document.getElementById("userName")
const password_input= document.getElementById("password")

function login(event){
    event.preventDefault()
    try {
        let userName=userName_input.value;
        let password= password_input.value;
        const userDetails=JSON.parse(localStorage.getItem("user"))
        console.log(userDetails)

        if(userName===userDetails.userName && password=== userDetails.password){
         
            alert("login successful")
                    localStorage.setItem("loggedIn", "true")
            window.location="/index.html"
        } else{
            alert("userName or password is incorrect")
        }
    } catch (error) {
        console.log("error")
    }

 
  
}

// function init(){
  
//   const userDetials =JSON.parse(localStorage.getItem("user"))
//   const loggedIn = localStorage.getItem("loggedIn", true)

   
//   if(userDetials &&loggedIn==="true"){ 
//    return  window.location.href="/index.html"
    
//   }
// //    else if(userDetials&& loggedIn==="false"){
// //     window.location.href="/templates/login.html"
// //   } else if(userDetials&& loggedIn=== null){
// //     window.location.href="/templates/signup.html"
// //   }

// }
// init()
