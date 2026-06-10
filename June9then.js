fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
        users.forEach((user) => {
            console.log("Name:", user.name);
            console.log("Email:", user.email);
        });
    })
    .catch(error => {
        console.log(error);
    });

async function fetchUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
    } catch (error) {
        console.log(error);
    }
}
// Call the function
fetchUsers();