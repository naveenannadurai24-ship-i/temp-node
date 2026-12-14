const {readFileSync,writeFileSync}= require('fs')

const first = readFileSync('./content/first.txt','utf-8')
const second = readFileSync('./content/second.txt','utf-8')

console.log(first,second)

// for writeFileSync first parameter is path to the file and second parameter is value for the file and the third is an an object to append the file with a property name 'flag'

writeFileSync('./content/result-sync.txt',`here is the result: ${first},${second}`,{flag:'a'})

