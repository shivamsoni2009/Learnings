import express from 'express';
const app = express();

app.use(express.json())

const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        age: 28,
        city: "New York"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane.smith@example.com",
        age: 32,
        city: "Los Angeles"
    },
    {
        id: 3,
        name: "Mike Johnson",
        email: "mike.johnson@example.com",
        age: 25,
        city: "Chicago"
    },
    {
        id: 4,
        name: "Sarah Wilson",
        email: "sarah.wilson@example.com",
        age: 30,
        city: "Houston"
    },
    {
        id: 5,
        name: "David Brown",
        email: "david.brown@example.com",
        age: 35,
        city: "Phoenix"
    }
]

app.get('/',(req,res)=>{
    res.status(200).json(users)

})

app.post('/createuser',(req,res)=>{
    const newUser = {
        id: req.body.id || users.length + 1,
        name: req.body.name,
        email: req.body.email,
        age: req.body.age,
        city: req.body.city
    }
    
    // Check if user with same ID already exists
    const existingUser = users.find(u => u.id == newUser.id)
    if (existingUser) {
        return res.status(400).json({message: "User with this ID already exists"})
    }
    
    users.push(newUser)
    res.status(201).json({message:"User created successfully", user: newUser})
})
 

app.put('/updateduser/:id',(req,res)=>{
    const userIndex = users.findIndex(u=>u.id==req.params.id)
    if(userIndex===-1) return res.status(404).json({message:"user not found"})
    users[userIndex] = {...users[userIndex],...req.body}
    res.status(200).json({message:"user updated successfully",users})
})

app.delete('/deleteuser/:id',(req,res)=>{
    let userIndex = users.findIndex(u=>u.id==req.params.id) 
    if(userIndex===-1) return res.status(404).json({message:"user not found"})
    const deletedUser = users[userIndex]
    users.splice(userIndex, 1)
    res.status(200).json({message:"user deleted successfully", user: deletedUser})
})

app.listen('3000',()=>{
    console.log('server is running on port 3000')
})