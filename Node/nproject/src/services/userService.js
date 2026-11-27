let users = [{ id: 1, name: 'John Doe' }, { id: 2, name: 'Jane Smith' }];

exports.getAllusers = ()=>users
exports.getElementById = (id)=>users.find(user=>user.id=id)
exports.createUser = (data)=>{
    const newUser = {id:users.length+1,...data}
    users.push(newUser)
    return newUser
}
