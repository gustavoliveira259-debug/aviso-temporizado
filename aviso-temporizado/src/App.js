import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Estado para controlar a visibilidade da mensagem
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    // Configura o temporizador de 3 segundos
    const timer = setTimeout(() => {
      setVisivel(false); // Torna a mensagem invisível após 3 segundos
    }, 3000);

    // Função de limpeza do temporizador, chamada quando o componente é desmontado
    return () => clearTimeout(timer);
  }, []); // O array vazio significa que o efeito roda apenas uma vez, na montagem do componente

  return (
    <div className="App">
      <h1>Componente de Aviso com Temporizador</h1>
      {visivel && <p>Bem-vindo!</p>} {/* Exibe a mensagem enquanto "visivel" for true */}
    </div>
  );
}

export default App;
