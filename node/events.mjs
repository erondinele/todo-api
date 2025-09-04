import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

eventEmitter.addListener("Evento1 Lançado", (login, password) =>
  console.log(
    `Escutei o Evento1! O usuário ${login} quer acessar com a senha ${password}`
  )
);

eventEmitter.emit("Evento1 Lançado", "EvertonPereira1", "PanquekaSapeka");
