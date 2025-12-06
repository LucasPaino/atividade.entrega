import { useEffect, useState } from "react";
import ProdutoCard from "../components/ProdutoCard";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const [form, setForm] = useState({
    nome: "",
    preco: "",
    descricao: "",
    imagem: ""
  });

  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: "Camiseta React",
          preco: 79.9,
          descricao: "Camiseta confortável com estampa React.",
          imagem: "https://via.placeholder.com/200"
        },
        {
          id: 2,
          nome: "Mouse Gamer",
          preco: 149.9,
          descricao: "Mouse com RGB e alta precisão.",
          imagem: "https://via.placeholder.com/200"
        }
      ]);
      setCarregando(false);
    }, 1500);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function adicionarProduto(e) {
    e.preventDefault();

    const novoProduto = {
      id: produtos.length + 1,
      ...form
    };

    setProdutos([...produtos, novoProduto]);

    setForm({
      nome: "",
      preco: "",
      descricao: "",
      imagem: ""
    });
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Catálogo de Produtos</h1>

      {carregando ? (
        <p>Carregando produtos...</p>
      ) : (
        <>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {produtos.map((p) => (
              <ProdutoCard 
                key={p.id}
                nome={p.nome}
                preco={p.preco}
                descricao={p.descricao}
                imagem={p.imagem}
              />
            ))}
          </div>

          <h2 style={{ marginTop: 30 }}>Adicionar novo produto</h2>

          <form onSubmit={adicionarProduto} style={{ display: "flex", flexDirection: "column", width: 300, gap: 10 }}>
            
            <input 
              type="text"
              name="nome"
              placeholder="Nome do produto"
              value={form.nome}
              onChange={handleChange}
              required
            />

            <input 
              type="number"
              name="preco"
              placeholder="Preço"
              value={form.preco}
              onChange={handleChange}
              required
            />

            <textarea
              name="descricao"
              placeholder="Descrição"
              value={form.descricao}
              onChange={handleChange}
              required
            />

            <input 
              type="text"
              name="imagem"
              placeholder="URL da imagem (opcional)"
              value={form.imagem}
              onChange={handleChange}
            />

            <button type="submit">Adicionar Produto</button>
          </form>
        </>
      )}
    </div>
  );
}