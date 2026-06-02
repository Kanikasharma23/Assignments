// Closure Counter
function createCounter() {
    let count = 0;

    return function () {
        if (count >= 2) {
            throw new Error("Counter limit reached!");
        }
        return ++count;
    };
}
const counter = createCounter();
try {
    console.log("Counter:", counter());
    console.log("Counter:", counter());
    console.log("Counter:", counter());
} catch (error) {
    console.log("Counter Error:", error.message);
}
// Promise Example
new Promise((resolve, reject) => {
    const success = false;

    if (success) {
        resolve("Data fetched successfully!");
    } else {
        reject(new Error("Failed to fetch data!"));
    }
})
.then(result => console.log(result))
.catch(error => console.log("Promise Error:", error.message));