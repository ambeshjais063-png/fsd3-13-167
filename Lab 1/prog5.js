import http from 'http' 
 
const server = http.createServer((req, res) => { 
 
    console.log("Method:", req.method); 
    console.log("url:", req.url); 
 
    if(req.url == '/'){ 
        res.setHeader("content-type", "text/html"); 
        res.end("<h1>Hello Server</h1>");     
    } 
 
}); 
server.listen(5000,()=>console.log("prg5 is running"))