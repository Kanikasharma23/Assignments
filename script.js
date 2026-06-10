document.addEventListener("DOMContentLoaded", () => {
    fetchUsers();
});
async function fetchUsers() {
    const loading = document.getElementById("loading");
    const usersTable = document.getElementById("users");
    try {
        // Show loading message
        loading.textContent = "Loading users...";

        // Fetch data
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Check response
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert to JSON
        const users = await response.json();

        // Clear table before adding data
        usersTable.innerHTML = "";

        // Display users
        users.forEach(user => {
            usersTable.innerHTML += `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                </tr>
            `;
        });

    } catch (error) {

        usersTable.innerHTML = `
            <tr>
                <td colspan="2">${error.message}</td>
            </tr>
        `;

    } finally {
        // Hide loading message
        loading.textContent = "";
    }
}