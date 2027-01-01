const express=require('express');
const mongoose =require('mongoose');
const app=express();
const Student=require('./student');
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/studentDB').then(()=>{
    console.log('Connected to MongoDB');
}).catch((err)=>{
    console.log('Error connecting to MongoDB:',err);
});

// test api 

app.get('/',(req,res)=>{
    res.send('<h1>Welcome to the Home Page</h1>');
});

app.post('/students',async(req,res)=>{
    try{
        const student=new Student(req.body);
        await student.save();
        res.status(201).json({
            message:'Student created successfully',
            data:student
        });
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

app.get('/students',async(req,res)=>{
    try{
        const student=await Student.find();
        res.status(200).json(student);
    }catch(err){
        res.status(500).json({message:'Error fetching students',error:err.message});
    }
});

app.get('/students/:id',async(req,res)=>{
    try{
        const studentData=await student.findById(req.params.id);
        if(!studentData){
            return res.status(404).json({message:'Student not found'});
        }
        res.status(200).json(studentData);
    }catch(err){
        res.status(500).json({message:'Error fetching student',error:err.message});
    }
});

app.listen(3000,()=>{
    console.log('Server running at http://localhost:3000/');
});