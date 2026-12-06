// strings nao sao arrays

var greet = 'Hello '
var user = 'Vini'

console.log(greet + user) // Hello Vini
console.log(greet.concat(user)) // Hello Vini
console.log(user.length)
console.log(user.charAt(0)) // V
console.log(user.indexOf('V')) // 0
console.log(user.indexOf('i')) // 1
console.log(user.lastIndexOf('i')) // 3
console.log(user.split('n')) // ['vi', 'i']
console.log(user.toUpperCase()) // VINI
console.log(user.toLowerCase()) // vini