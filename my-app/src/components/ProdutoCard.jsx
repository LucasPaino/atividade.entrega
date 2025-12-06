export default function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12, borderRadius: 8, width: 250 }}>
      {imagem && <img src={imagem} alt={nome} style={{ width: "100%", borderRadius: 6 }} />}
      <h3>{nome}</h3>
      <p><strong>Preço:</strong> R$ {preco}</p>
      <p>{descricao}</p>
    </div>
  );
}