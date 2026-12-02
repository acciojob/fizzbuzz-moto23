//your JS code here. If required.
let result = [];

// Generate numbers from 1 to 100
for (let i = 1; i <= 100; i++) {

    // Check divisibility by both 3 and 5 first
    if (i % 15 === 0) {
        result.push("FizzBuzz");
    } 
    else if (i % 3 === 0) {
        result.push("Fizz");
    } 
    else if (i % 5 === 0) {
        result.push("Buzz");
    } 
    else {
        result.push(i.toString());
    }
}

// Combine all values using newline and display one alert
alert(result.join("\n"));