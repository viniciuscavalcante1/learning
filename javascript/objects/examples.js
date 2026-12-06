// objects - colecoes de propriedades agrupadas representadas com chave e valor, parecido com dicionarios em python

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