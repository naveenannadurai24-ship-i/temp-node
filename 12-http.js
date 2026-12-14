const http = require('http')

// req - request that comming from the client
// res - response that goes from the server
const server = http.createServer((req,res)=>{
    if(req.url === '/'){
        res.end('welcome to our home page') 
    }
    if(req.url ==='/about'){
        res.end('here is our short history')
    }
    res.end(`
        <h1>oops!</h1>
        <p>we can seem to find the page you are looking for</p>
        <a href="/">back home</a>
    `)
})

server.listen(5000)