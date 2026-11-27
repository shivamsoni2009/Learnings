const http = require("node:http")
const cluster = require("node:cluster")






if(cluster.isPrimary){
    cluster.fork()
    cluster.fork()
}else{
const server = http.createServer((req,res)=>{
    if(req.url=="/"){
        res.writeHead(200,{'Content-Type':"text/plain"})
        res.end("main page")
    }else if(req.url=="/slow-page"){
        for (let i = 0; i < 10000000000; i++) {}
        res.writeHead(200,{'Content-Type':"text/plain"})
        res.end("Hello from slow page")
    }
})


server.listen(3000,()=>console.log("server is running"))
}
