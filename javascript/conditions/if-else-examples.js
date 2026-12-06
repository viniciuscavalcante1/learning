// if, else if, else
// normalmente usado com poucas condições

var place = 'first'

if (place == 'first') {
    console.log('Gold')
} else if (place == 'second') {
    console.log('Silver')
} else if (place == 'third') {
    console.log('Bronze')
} else {
    console.log('No medal')
}

if (light == 'green') {
    console.log('Drive')
} else if (light == 'orange') {
    console.log('Get ready') 
} else if (light == 'red') {
    console.log('Stop')
} else {
    // aqui roda se nada bater
    console.log('The light is not green, orange or red')
}

// múltiplas condições

var weather = 'sunny'
var temperature = 30

if (weather === 'sunny' && temperature > 20) {
    console.log('Go for a picnic')
} else if (weather === 'rainy' || temperature < 10) {
    console.log('Stay indoors')
}

// switch
// normalmente usado quando há muitas condições
// switch não funciona para comparações complexas

switch (place) {
    case 'first':
        console.log('Gold')
        break // exit loop
    case 'second':
        console.log('Silver')
        break
    case 'third':
        console.log('Bronze')
        break
    default:
}

switch (light) {
    case 'green':
        console.log('Drive')
        break
    case 'orange':
        console.log('Get ready')
        break
    case 'red':
        console.log('Stop')
        break
    default:
        console.log('The light is not green, orange or red')
}