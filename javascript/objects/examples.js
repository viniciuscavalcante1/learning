// objects - colecoes de propriedades agrupadas representadas com chave e valor, parecido com dicionarios em python
// as chaves sao as propriedades do objeto, e podem ser funcoes tbm! que sao conhecidas como metodos

var storeManager = {}
storeManager.rangeTilesPerTurn = 4
storeManager.socialSkills = 50
storeManager.streetSmarts = 50
storeManager.health = 30
storeManager.specialAbility = 'finding business opportunities'
storeManager.greeting = "Let's make some money"

var assistantManager = {
    movement: 3,
    socialSkills: 30,
    streetSmarts: 30,
    health: 40
}

console.log(assistantManager)
console.log(assistantManager.health)

var house = {}
house['rooms'] = 4
house['color'] = 'pink'
house['price'] = 1234
console.log(house)

var car = {}
car.color = 'red'
car.turnKey = function() {
    console.log('engine running')
}
