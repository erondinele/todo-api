const http = require("http");

const tarefas = ["Estudar Node", "Criar minha primeira API", "Beber água"];

const servidor = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(tarefas));
});

servidor.listen(3000, () => {
  console.log("Servidor de tarefas rodando em http://localhost:3000");
});
