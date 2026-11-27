const http = require('node:http')
const cluster = require('node:cluster')

if(cluster.isMaster){
    console.log('this is master process',process.pid)
    cluster.fork()
    cluster.fork()

}else{
    const server = http.createServer((req,res)=>{
        if(req.url=== '/'){
            res.writeHead(200,{'Content-Type':'text/plain'})
            res.end('Home page')
        }else if(req.url==='/slow-page'){

            for(let i=0;i<6000000000000;i++){
                res.writeHead(200,{'Content-Type':'text/plain'})
                res.end('slow page')
            }

        }
    })

    server.listen('5000',()=>{
        console.log("serve is listen on 5000")
    })
}