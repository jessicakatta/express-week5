const express=require('express');
const app=express();
const port=3000;
const users=[
    {id:4251,
        name:"jessica"},
    {id:4250,
        name:"harshitha"},
    {id:4279,
        name:"srija"}
]
app.get('/',(req,res)=>{
   res.send("server is running");
});
app.get('/users',(req,res)=>{
    res.json(users);
});
app.post('/users', (req, res) => {
    res.send("User created");
});
app.listen(port,()=>{
    console.log("server is running");
});
