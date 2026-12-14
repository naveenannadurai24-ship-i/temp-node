const { readFile, writeFile} = require('fs')

console.log('start')
readFile('./content/first.txt','Utf8',(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    const first = result;
    readFile('./content/second.txt','utf8',(err,result)=>{
        if(err){
        console.log(err)
        return
        }
        const second = result;
        writeFile('./content/result-async.txt',`here is the result: ${first},${second}`,(err,result)=>{
            if(err){
                console.log(err)
                return
            }
            console.log('i m done with the task')
        })
    })
})
console.log('start new task')

//note: if we dont provide 'utf8' it will show buffer 