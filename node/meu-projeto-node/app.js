const http = require("http");

const servidor = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("Meu primeiro servidor em Node!");
});

servidor.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
