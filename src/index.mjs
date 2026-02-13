import express from "express"

const app =express();

const PORT=(3000);

let users=[
    
         { id: 1, name: "Alice" },
         { id: 2, name: "Bob" },
        { id: 3, name: "Charlie" },
        {id:4,name:"imthiyas"},
        {id:5,name:"afrith"}
    
]



app.get('/',(req,res)=>{
    console.log("this is smeall ")
})

app.get('/users',(req,res)=>{
    res.send(users)
})

app.get('/users/:id',(req,res)=>{
    const id=parseInt(req.params.id);
//   console.log(id)
if(isNaN(id)){
    res.status(400).send("message")
}
const user =users.find((user)=>user.id ===id)
if(user){
  res.send(user)
}
res.send({meg:"user not found"})
})

app.listen(PORT,()=>{
    console.log(`this is meassage ${PORT} `)
})