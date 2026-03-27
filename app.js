import express from "express";
import  cors from 'cors';
import { Cliente } from "./models/clientes.js";

const app = express();

const port = 3000;

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}))

app.post("/cadastro", function (req, res) {
  const { nome, telefone, status } = req.body;
  // Adicionar lógica de cadastro aqui
 Cliente.create({nome, telefone, status})
  .then((cliente) => {

    res.status(201).json({
mensagem: "Cliente cadastrado com sucesso parabens meo",
cliente,
});
  })

  .catch(() => {
    res.status(500).json({error: "Erro ao cadastrar cliente"})
  });
});

app.delete("/deletar/:id", function (req, res) {
  Cliente.destroy({
    where: {
      id: req.params.id,
    },
  })
    .then((linhasAfetadas) => {
      if (linhasAfetadas === 0) {
        return res.status(400).json({ erro: "cliente não encontrado" });
      }
      res.status(200).json().send();
    })
    .catch((error) => {
      res.status(400).json({ error: error });
    });
});

app.patch("/atualizar/:id", function (req, res) {
 Cliente.update(
    {
      nome: req.body.nome,

      telefone: req.body.telefone,

      status: req.body.status,
    },
    { where: { id: req.params.id } },
  )
    .then((linhasAfetadas) => {
      if (linhasAfetadas === 0) {
        return res.status(200).json({ erro: "cliente nao encontrado" });
      }
      return res
        .status(200)
        .json({ message: "cliente atualizado com sucesso" });
    })
    .catch(() => {
      res.status(400).json({ error: "Erro atualizar cliente" });
    });
});

app.get("/", function (req, res) {
  Cliente.findAll()
    .then((produtos) => {
      res.status(200).json(Cliente);
    })
    .catch((error) => {
      res.status(400).json({ error: error });
    });
});

app.listen(port, function () {
  console.log("servidor rodando");
});
