import { BrowserRouter, Routes, Route } from "react-router-dom";
// Importa os componentes necessários para criar rotas:
// BrowserRouter: envolve toda a aplicação e habilita o uso de rotas com URLs reais.
// Routes: container que agrupa todas as rotas.
// Route: define cada rota individual (caminho e componente).

//importa os componentes
import Home from "./pages/Home";
import Filme from "./pages/Filme";
import Favoritos from "./pages/Favoritos";

import Erro from "./pages/Erro";

import Header from "./components/Header";

//Define o componente RoutesApp, que organiza a navegação da aplicação.
function RoutesApp() {
  //Envolve todo o sistema de rotas com BrowserRouter, permitindo que o React controle a navegação via URL.
  return (
    <BrowserRouter>
      {/*Renderiza o cabeçalho em todas as páginas, independentemente da rota.*/}
      <Header />
      {/*Inicia o agrupamento das rotas.*/}
      <Routes>
        {/*Quando o usuário acessa /, o React renderiza o componente . O element recebe um JSX, ou seja, o componente que será exibido.*/}
        <Route path="/" element={<Home />} />
        <Route path="/filme/:id" element={<Filme />} />
        <Route path="/favoritos" element={<Favoritos />} />
        {/*Rota de erro sempre fica no final*/}
        <Route path="*" element={<Erro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default RoutesApp;
//Exporta o componente RoutesApp para ser usado em outro lugar, como no App.js.
