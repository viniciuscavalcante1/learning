for (i = 1; i <= 2; i++) { // outer loop
    for (j = 1; j <= 7; j++) { // inner loop
        console.log('Week', i, 'day', j)
    }
}

for (var firstNum = 0; firstNum < 2; firstNum++) {
    console.log(firstNum)
}

for (var secondNum = 0; secondNum < 10; secondNum++) {
    console.log(secondNum)
}

for (var firstNum = 0; firstNum < 2; firstNum++) {
    for (var secondNum = 0; secondNum < 10; secondNum++) {
        console.log(firstNum, secondNum)
    }
}