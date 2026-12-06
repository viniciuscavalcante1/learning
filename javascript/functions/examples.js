// funcoes podem retornar

function addTwoNumbers(a, b) { // function declaration with parameters
    var c = a + b // function body
    return c
}

console.log(addTwoNumbers(2, 3)) // function calling with arguments
console.log(addTwoNumbers(4, 6))

function listArrayItems(arr) {
    for (var i = 0; i < arr.length; i++) {
        console.log(i + 1, arr[i])
    }
}

fruits = ['uva', 'morango', 'melancia']
listArrayItems(fruits)