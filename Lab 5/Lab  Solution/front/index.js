async function getUsers() {
    let data = await fetch("http://localhost:3000/users")
    let users = await data.json()
    console.log(users);
}
getUsers()

async function getTodos() {
    let data = await fetch("http://localhost:3000/todos")
    let todos = await data.json()
    console.log(todos);
}
getTodos()