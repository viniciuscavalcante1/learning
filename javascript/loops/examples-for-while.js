// for
// loop a block of code a certain number of times
// usually has a counter variable with a condition to be met and the counter incremented
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break // stop when i is 3
    }
    console.log(i)
}

// i -> counter
// i stands for iterator
for (var i = 1; i < 101; i++) {
    console.log(i)
}

// while loop
// run for as long as the condition is true, with start counter setted outside
var i = 1
while (i < 4) {
    console.log(i)
    i = i + 1
}

var counter = 3
while (counter > 0) {
    console.log(counter)
    counter--
}