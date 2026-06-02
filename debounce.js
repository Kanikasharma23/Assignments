function debounce(callback, delay) {
    let timerId;
    return function (...args) {
        const startTime = Date.now();
        clearTimeout(timerId);
        timerId = setTimeout(() => {
            console.log(`Executed after ${Date.now() - startTime} ms`);
            callback.apply(this, args);
        }, delay);
    };
}
function printMessage(message) {
    console.log("Message:", message);
}
const debouncedPrint = debounce(printMessage, 1000);
debouncedPrint("Hello");
debouncedPrint("Hello World");
debouncedPrint("Debounce Utility");