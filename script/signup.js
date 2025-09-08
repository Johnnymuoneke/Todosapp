const fullName_input= document.getElementById("fullname");
const userName_input = document.getElementById("userName");
const password_input = document.getElementById("password");
const email_input= document.getElementById("email")
const dob_input= document.getElementById("date")

function init(){
    console.log("initializing website...")
    const userDetails= JSON.parse(localStorage.getItem("user"))
}

function handelSignUP(event){
  event.preventDefault()
  try {
    const firstName= fullName_input.value;
    const userName=  userName_input.value;
    const password=  password_input.value;
    const email =    email_input.value;
    const dob =      dob_input.value;


    const userDetails={
      firstName,
      userName,
      password,
      email,
      dob
    }

localStorage.setItem("user", JSON.stringify(userDetails))
alert("sign up succesful")
localStorage.setItem("loggedin", "true")
window.location.href="/templates/login.html"

  } catch (error) {
     console.log(error)
  }

  
}


// function ini(){
//   const userDetails=JSON.parse(localStorage.getItem("user"))
//     const loggedIn= localStorage.getItem("loggedin", true)

//     if (userDetails&& loggedIn==="true"){
//       return window.location.href="/index.html"
//     } 
//     // else if (userDetails && loggedIn==="false"){
//     //   window.location.href="/templates/login.html"
//     // }else if(userDetails && loggedIn===null){
//     //   window.location.href="/index.html"
//     // }


//   }
  
// ini()