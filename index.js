const express = require("express");

const app = express();

const port = 8080;

const path = require("path");

app.set("view engine","ejs");

app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));

app.use(express.json());

app.use(express.static(path.join(__dirname,"public")));

const {v4:uuidv4} = require("uuid");

const methodOverRide = require("method-override");

app.use(methodOverRide("_method"));


let tasks = [];


app.get("/task",(req,res)=>{

    res.render("homepage",{tasks})
})

app.get("/task/new",(req,res)=>{

    res.render("addtask")
})

app.post("/task",(req,res)=>{

    let {username,task} = req.body;

    // console.log(username);
    // console.log(task);

    tasks.push({id:uuidv4(),username:username,task:task});

    res.redirect("http://localhost:8080/task");
})

app.get("/task/:id",(req,res)=>{


    let {id} = req.params;

    //   console.log(id)

    let task = {};

    // console.log(id)


    for(let i=0;i<tasks.length;i++){
//   console.log(tasks[i].id)
        if(tasks[i].id==id){
            // console.log(tasks[i])
            task.id=tasks[i].id;
            task.username=tasks[i].username;
            task.task=tasks[i].task;
            break;
            
        }
    }
    // console.log(task)

   res.render("edittask",{task})
})

app.patch("/task/:id",(req,res)=>{

    let {id} = req.params;

    let {task} = req.body;

    // console.log(id);

    for(let i = 0; i<tasks.length; i++){

        if(tasks[i].id===id){
            // console.log("W")
            tasks[i].task=task;
            break;
        }
    }

    res.redirect("http://localhost:8080/task")

})


app.delete("/task/:id",(req,res)=>{

    let {id} = req.params;

    let i=0;

    for(i; i<tasks.length; i++){

        if(tasks[i].id===id){
            break;
        }
    }

    if(i>=0){
        for(let j=i;j<tasks.length-1;j++){
            tasks[i]=tasks[i+1];
        }
        tasks.length--
    }

    res.redirect("http://localhost:8080/task")

})


app.get("/task/view/:username",(req,res)=>{


    let {username} = req.params;

    //   console.log(id)

    let task=[];


    for(let i=0;i<tasks.length;i++){
        if(tasks[i].username==username){
        task.push({id:tasks[i].id,username:tasks[i].username,task:tasks[i].task});    
            
        }
    }
  

   res.render("viewtask",{task})
})

app.listen(port,()=>{

    console.log(`server listening at port ${port}`);
})