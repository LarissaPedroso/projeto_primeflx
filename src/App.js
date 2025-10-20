import RoutesApp from "./routes"; //esse componente 'RoutesApp' define as rotas da aplicacao
import { ToastContainer } from "react-toastify"; // biblioteca responsável por exibir notificacoes
import "react-toastify/dist/ReactToastify.css"; //arq necessário para estilizar o toast

function App() {
  //componente raiz
  return (
    //retorna um JSX: extensao do js que permite escrever html dentro do js
    <div className="App">
      {" "}
      {/*className é chamada no arq css*/}
      <ToastContainer autoClose={3000} />{" "}
      {/*Renderiza o container de notificacoes, 3000 sao 3000ms, tempo para o toast fechar 3s*/}
      <RoutesApp /> {/*renderiza o componente de rotas*/}
    </div>
  );
}

export default App; //exporta o componente App como padrao
//todo esse cod seria a view
