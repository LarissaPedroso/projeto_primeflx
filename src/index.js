import React from "react"; //Importa a biblioteca React, que é essencial para criar componentes e usar JSX.
import ReactDOM from "react-dom/client"; //Importa o módulo ReactDOM, responsável por renderizar os componentes React no navegador.
import "./index.css"; //importa a estilizacao global
import App from "./App"; //importa o componente RAIZ

const root = ReactDOM.createRoot(document.getElementById("root")); //encontra o elemento html com o id root é nele que será inserido o que foi renderizado com jsx
root.render(
  //renderiza o conteúdo dentro da raiz criada
  <React.StrictMode>
    {" "}
    {/*é um modo de verificacao que ajuda a identificar problemas no cod*/}
    <App /> {/*componente principal*/}
  </React.StrictMode>
);
