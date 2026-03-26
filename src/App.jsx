 import { useState } from 'react'
import './App.css'

// --- COMPONENTE 1: Card de Informação (Reutilizável) ---
// Explicação: Este componente recebe "props" (dados) e os exibe.
function CardGuia({ titulo, descricao, link }) {
  return (
    <div className="card-guia">
      <h4>{titulo}</h4>
      <p>{descricao}</p>
      <a href={link} target="_blank" rel="noreferrer">Acessar Portal</a>
    </div>
  )
}

function App() {
  // --- GERENCIAMENTO DE ESTADO (useState) ---
  // Explicação: Criamos uma lista de objetos que representa nossos dados.
  const [servicos] = useState([
    { id: 1, titulo: "Portal do Aluno", desc: "Notas, faltas e boletos.", link: "#" },
    { id: 2, titulo: "Biblioteca Digital", desc: "Acervo completo de livros.", link: "#" },
    { id: 3, titulo: "AVA - Canvas", desc: "Suas aulas online e materiais.", link: "#" }
  ]);

  // Estado para interação do usuário (filtro ou busca)
  const [busca, setBusca] = useState("");

  // --- RENDERIZAÇÃO DINÂMICA ---
  // Explicação: Filtramos a lista original com base no que o usuário digita.
  const servicosFiltrados = servicos.filter(item => 
    item.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="container-unama">
      <header className="header-unama">
        <img src="https://www.unama.br/sites/unama.br/files/unama_0.png" alt="Logo UNAMA" width="150" />
        <h1>Guia do Estudante</h1>
        
        {/* INTERAÇÃO COM O USUÁRIO */}
        <div className="busca-container">
          <input 
            type="text" 
            placeholder="O que você procura?" 
            value={busca}
            onChange={(e) => setBusca(e.target.value)} 
          />
        </div>
      </header>

      <main className="grid-servicos">
        {/* RENDERIZAÇÃO DINÂMICA (Map) */}
        {servicosFiltrados.length > 0 ? (
          servicosFiltrados.map(servico => (
            <CardGuia 
              key={servico.id} 
              titulo={servico.titulo} 
              descricao={servico.desc} 
              link={servico.link}
            />
          ))
        ) : (
          <p>Nenhum serviço encontrado para "{busca}"</p>
        )}
      </main>
    </div>
  )
}

export default App