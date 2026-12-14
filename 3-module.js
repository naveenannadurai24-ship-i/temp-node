
// CommonJs, every file is module (by default)
//Modules  - encapsulated code (only share minimum)

const names = require('./4-names')
const sayHi = require('./5-utils')
const data = require('./6-alternative-method')
require('./7-mind-grenade')

sayHi(names.suguna)
sayHi(names.annadurai) 
sayHi(data.items[1]) 
sayHi(data.singlename.name) 
console.log(data)
