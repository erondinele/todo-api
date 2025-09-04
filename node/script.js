import { rename } from "node:fs/promises";
// console.log("Eu sou o programa do arquivo scrpt.js");

const oldName = process.argv[2];
const newName = process.argv[3];

rename(oldName, newName)
  .then(() => console.log(`Arquivo renomeado para ${newName}`))
  .catch(() => console.log(`Não foi possível renomear ao arquivo ${oldName}`));

//console.log(process.argv);
