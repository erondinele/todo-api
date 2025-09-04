const express = require("express");
const app = express();
app.use(express.json());

// nossa "base de dados" em memória
const tarefas = [
  { id: 1, titulo: "Estudar Node.js" },
  { id: 2, titulo: "Criar primeira API" },
  { id: 3, titulo: "Beber água 💧" },
];

// rota raiz
app.get("/", (req, res) => {
  res.send("🚀 Servidor Express funcionando!");
});

// rota de tarefas
app.get("/tarefas", (req, res) => {
  res.json(tarefas); // envia o array como JSON
});

//rota para adicionar tarefa
app.post("/tarefas", (req, res) => {
  const novaTarefa = {
    id: tarefas.length + 1, // gera id simples
    titulo: req.body.titulo, // pega o título enviado pelo cliente
  };
  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa); // retorna a tarefa criada
});

// subir servidor
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
