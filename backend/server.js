
const express=require('express');
const cors=require('cors');
const app=express();
const mysql=require('mysql2');
app.use(cors());
app.use(express.json());

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'pradeepa',
    database:'todo'
})

db.connect((err)=>{
    if(err){
        console.log("error connecting to database");
        return
    }
        console.log("connection completed to database");

})

app.get('/',(req,resu)=>{
    console.log('default route');
    db.query(`select * from todoitems`,(err,res)=>{
        if(err) {
            console.log("error in query",err);
            return ;
        }
        console.log("data : ",res);
        resu.send(res);
        })
       
})


app.post('/add-item',(req,res)=>{
    console.log(req.body);
    
    db.query(`insert into todoitems(item)values('${req.body.text}');`,(err,results)=>{
        if(err) {
            console.log("error in query",err);
            return ;
        }
        console.log("added the task");
        })

        res.send("added sucessfully");
})

app.put('/edit-item',(req,res)=>{
    db.query(`update todoitems set item="${req.body.item}" where ID=${req.body.ID}`,(err,results)=>{
        if(err) {
            console.log("error in query",err);
            return ;
        }
        console.log("EDITED the task");
        })
        res.send("success");
})

app.delete('/del-item',(req,res)=>{
    db.query(`delete from todoitems where ID=${req.body.ID};`,(err,results)=>{
        if(err) {
            console.log("error in query",err);
            return ;
        }
        console.log("DELETED the task");
        })
        res.send("success");
})
app.listen(3000,()=>{
    console.log('server started at 3000 port')
})