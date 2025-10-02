import express from "express";
import sql from "./database.js"; 

const routes = express.Router();



routes.get('/produtos', async (req, res) => {
  try {
    const produtos = await sql`SELECT * FROM produtos ORDER BY id`;
    res.status(200).json(produtos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Cadastrar produto
routes.post('/produtos', async (req, res) => {
  const { nome, descricao, preco, quantidade, categoria } = req.body;
  if (!nome || preco === undefined || quantidade === undefined) {
    return res.status(400).json({ message: 'Campos obrigatórios faltando' });
  }
  try {
    const result = await sql`
      INSERT INTO produtos (nome, descricao, preco, quantidade, categoria)
      VALUES (${nome}, ${descricao}, ${preco}, ${quantidade}, ${categoria})
      RETURNING *`;
    res.status(201).json(result[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

routes.put('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, descricao, preco, quantidade, categoria } = req.body;
  try {
    await sql`
      UPDATE produtos
      SET nome=${nome}, descricao=${descricao}, preco=${preco}, quantidade=${quantidade}, categoria=${categoria}
      WHERE id=${id}`;
    res.status(200).json({ message: 'Produto atualizado' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Excluir produto
routes.delete('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await sql`DELETE FROM produtos WHERE id=${id}`;
    res.status(200).json({ message: 'Produto excluído' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});
export default routes;