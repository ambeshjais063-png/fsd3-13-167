import http form 'http';

const server = http.createServer((req, res) => {
    res.end('<h1>Hello World</h1>');
});

server.listen(3000, () => console.log("prg3 is running"));
