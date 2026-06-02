// utils.js
const Utils = {
    // Debounce Function
    debounce(func, delay) {
        let timer;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => {
                func.apply(this, args);
            }, delay);
        };
    },
    // Throttle Function
    throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;

                setTimeout(() => {
                    inThrottle = false;
                }, limit);
            }
        };
    },
    // Deep Clone Object
    deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    },

    // Capitalize First Letter
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    // Random Number Generator
    randomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // Format Date
    formatDate(date) {
        return new Date(date).toLocaleDateString();
    }
};

// Export for use in other files
export default Utils;

