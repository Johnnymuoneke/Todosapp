const addBtn =document.getElementById("addbtn")
const taskInput=document.getElementById("Taskinput")
const listTray=document.getElementById("listTray")



let savedTask=[]
 
// website initialization
 function init(){
   console.log("initializing website")
   const userDetials =JSON.parse(localStorage.getItem("user"))
   const loggedIn = localStorage.getItem("loggedIn", true)


   savedTask=JSON.parse(localStorage.getItem("tasks")) ||[]
   if (savedTask) rendertasks();

   if(userDetials &&loggedIn==="true"){ 
    return  
   }
    else if(userDetials&& loggedIn==="false"){
     window.location.href="/templates/login.html"
   } else if(userDetials&& loggedIn=== null){
     window.location.href="/templates/signup.html"
   }
   
   
// const check =tasks[index].completed
//    check === true? localStorage.getItem("check") :console.log("tick completed task");
//    rendertasks()
 }
 init()
// function applycheck(){
//  if( tasks[index].completed){
//    localStorage.getItem("check", tasks[index].completed)
//  }}

 function updatetasks(task){
  localStorage.setItem("tasks",JSON.stringify(tasks))
 }

//  tasks[index].completed.addEventListener("click", ()=>{
//   const check =tasks[index].completed
//     localStorage.setItem("checked", tasks[index].completed ===true)

//     if(tasks[index].completed===true){
//   localStorage.getItem("checked")
//   updatetasks(task)
//   rendertasks()
 
//  }
//  })



// task list array
let tasks =savedTask


// add task function
function addTask(){
if(taskInput.value===""){
  alert("the task input cannot be empty")
  return
}
  const taskObj={
    task:"",
    date: new Date(),
    completed:false

  }

  taskObj.task = taskInput.value;
  tasks.push(taskObj)
  
  localStorage.setItem("tasks", JSON.stringify(tasks))
  rendertasks()
  taskInput.value=""
  // JSON.parse(localStorage.getItem("tasks"))


  
  }

addBtn.addEventListener("click", addTask)

function rendertasks(){
  
  listTray.innerHTML=""
  savedTask.forEach((data,index) =>{
    const div =document.createElement("div")
    const p= document.createElement("p")
    const deleteBtn=document.createElement("button")
    const editBtn=document.createElement("button")
    const checkbox= document.createElement("input")
    checkbox.type="checkbox"

   

    p.textContent=data.task
    deleteBtn.textContent="Delete"
    editBtn.textContent="Edit"
     checkbox.checked = data.completed

    function remainchecked(){
       if(data.completed){
        localStorage.setItem("house", checkbox.checked)
        p.classList.toggle("completed", data.completed)
       }
     }
     remainchecked()
    

    // checkbox.checked=data.completed

    deleteBtn.addEventListener("click", ()=>{
      tasks.splice(index,1)
      updatetasks(tasks)
      rendertasks()
      
    })
    

    editBtn.addEventListener("click", () =>{
      const editInput = document.createElement("input")
      editInput.type="text"
      const savechangesBtn= document.createElement("button")
      const cancelBtn =document.createElement("button")
      const taskTobeEdited=tasks[index]
      editInput.value=taskTobeEdited.task
      savechangesBtn.textContent="Save Changes"
      cancelBtn.textContent="Cancel"

      checkbox.type="hidden"
      editBtn.innerHTML=""
      deleteBtn.innerHTML=""
      p.textContent=""

      savechangesBtn.classList.add("savechangesBtn")
      cancelBtn.classList.add("cancel")

      savechangesBtn.addEventListener("click", () =>{
        tasks[index].task=editInput.value
        updatetasks(tasks)
        rendertasks()
      })
      cancelBtn.addEventListener("click", ()=>{
        rendertasks()
      })
      

      p.append(editInput, savechangesBtn,cancelBtn)
    })

    checkbox.addEventListener("change", ()=>{
      tasks[index].completed=checkbox.checked
      p.classList.toggle("completed", tasks[index].completed)
       localStorage.setItem("click",  p.classList.toggle("completed", tasks[index].completed))
       updatetasks(tasks)
      // p.classList.toggle("notcompleted", !tasks[index].completed)

       

    })
    // function check(){
    // if(tasks[index].completed=== true){
    //      localStorage.setItem("check", tasks[index].completed)
    //      rendertasks()
    //    } }
       
  


      div.classList.add("listItem")
      deleteBtn.classList.add("deletebtn")
      editBtn.classList.add("editBtn")
      p.classList.add("taskText")
      checkbox.classList.add("checkBox")

      div.append(checkbox,p,editBtn,deleteBtn)

      listTray.append(div)
  })

 
}

    // function checkboxstate(){
    //   if(localStorage.getitem("checkboxState")==="true"){
    //     checkbox.checked= true
    //   }
    // }
    // checkboxstate()

    // checkbox.addeventlistener("change", ()=>{
    //   localStorage.setItem("checkboxState",checkbox.checked)
    // })

 function logout(){
    
    localStorage.setItem("loggedIn", "false")
    window.location.href="/templates/login.html"
    // localStorage.removeItem('loggedIn')
    window.location.reload();
  }

