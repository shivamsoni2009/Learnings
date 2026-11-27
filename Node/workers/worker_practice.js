const http = require("node:http");
const {Worker} = require("node:worker_threads")


  const server = http.createServer((req, res) => {
    if (req.url === "/") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Hello");
    } else if (req.url === "/slow-page") {
        const worker = new Worker("./worker_threads.js")
      worker.on("message",(j)=>{

          res.writeHead(200, { "Content-Type": "text/plain" });
          res.end(`Hello slow page ${j}`);
      })

    }
  });

  server.listen(3000, () =>
    console.log("server is running on port 3000")
  );
