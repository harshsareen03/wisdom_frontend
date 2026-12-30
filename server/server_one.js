const express=require('express');
const app=express();

let  students=[
    {id:1,name:'John Doe',age:20},
    {id:2,name:'Jane Smith',age:22},
    {id:3,name:'Mike Johnson',age:21}
];

app.get('/students',(req,res)=>{
    res.status(200).json(students);
});


app.get('/students/:id',(req,res)=>{
    const student=students.find(s=>s.id===Number(req.params.id));
    if(!student){
        return res.status(404).json({message:'Student not found'});
    }
    res.status(200).json(student);
});


// app.post('/students/:id',(req,res)=>{
//     const student=students.find(s=>s.id===Number(req.params.id));
//     if(!student){
//         return res.status(404).json({message:'Student not found'});
//     }
//     student.name=req.body.name;
//     student.age=req.body.age;
//     res.status(200).json(student);      
// })


// app.get('/',(req,res)=>{
//     res.send('<h1>Welcome to the Home Page</h1>');
// });

// app.get('/about',(req,res)=>{
//     res.send('<h1>About Us</h1>');
// });

// app.get('/contact',(req,res)=>{
//     res.send('<h1>Contact Us</h1>');
// });

// app.use((req,res)=>{
//     res.status(404).send('<h1>404 Not Found</h1>');
// });

app.listen(3000,()=>{
    console.log('Server running at http://localhost:3000/');
});