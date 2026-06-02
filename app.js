// app.js

import Utils from './utils.js';

console.log(Utils.capitalize("javascript"));
// Output: Javascript

console.log(Utils.randomNumber(1, 100));
// Output: Random number between 1 and 100

const obj = {
    name: "Kanika",
        age: 22
};

const clonedObj = Utils.deepClone(obj);

console.log(clonedObj);

const debouncedFunction = Utils.debounce(() => {
    console.log("Debounced Function Executed");
}, 1000);

debouncedFunction();