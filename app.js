//npm --v

//local dependency - use it only  this particular project
//npm i <packageName>

//global dependency - use it in any project
// npm install -g <packageName>

//package.json - manifest file (stores important info about project/package)
//npm init -y

const _ = require('lodash')

const items = [1, [2, [3, [4]]]]
const newitems = _.flattenDeep(items);
console.log(newitems);