let tasks = [
    {
        id: 1,
        title: "Learn JS",
        completed: false
    }
];
// Add Task
function addTask(id, title) {
    tasks.push({
        id: id,
        title: title,
        completed: false
    });
    console.log("Task Added");
}
// Delete Task
function deleteTask(id) {
    let taskExists = tasks.find(task => task.id === id);
    if (!taskExists) {
        console.log("Task Not Found to Deleted");
        return;
    }
    tasks = tasks.filter(task => task.id !== id);
          console.log("Task Deleted");
}
// Mark Task Completed
function markCompleted(id) {
    for (let task of tasks) {
        if (task.id === id) {
            task.completed = true;
            console.log("Task Marked Completed");
            return;
        }
    }
    console.log("Task Not Found");
}
// Display Tasks
function showTasks() {
    console.log(tasks);
}
// Function Calls
showTasks();
addTask(2, "Practice JS");
addTask(3, "Learn Arrays");              
showTasks();
markCompleted(2);
showTasks();
deleteTask(1);     
showTasks();   