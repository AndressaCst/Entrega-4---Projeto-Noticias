import express from "express";
import { db } from "./db";
import { noticias } from "./db/schema";
import { eq } from "drizzle-orm";

const app = express();
app.use(express.json());
const PORT = 3000;

// rota de teste
app.get("/", (req, res) => {
  res.send("API de notícias funcionando 🚀");
});

app.post("/noticias", async (req, res) => {
  const { titulo, conteudo } = req.body;

  if (!titulo || !conteudo) {
    return res.status(400).json({ erro: "Preencha todos os campos" });
  }

  try {
    await db.insert(noticias).values({
      titulo,
      conteudo,
    });

    res.status(201).json({ mensagem: "Notícia criada com sucesso!" });
  } catch (error) {
  console.log(error); // 👈 adiciona isso
  res.status(500).json({ erro: "Erro ao salvar notícia" });
}
});

app.get("/noticias", async (req, res) => {
  try {
    const resultado = await db.select().from(noticias);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar notícias" });
  }
});

app.delete("/noticias/:id", async (req, res) => {
  const id = Number(req.params.id);

  try {
    await db.delete(noticias).where(eq(noticias.id, id));

    res.json({ mensagem: "Notícia apagada com sucesso!" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao apagar notícia" });
  }
});

app.put("/noticias/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { titulo, conteudo } = req.body;

  if (!titulo || !conteudo) {
    return res.status(400).json({ erro: "Preencha todos os campos" });
  }

  try {
    await db
      .update(noticias)
      .set({ titulo, conteudo })
      .where(eq(noticias.id, id));

    res.json({ mensagem: "Notícia atualizada com sucesso!" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao atualizar notícia" });
  }
});

// iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});