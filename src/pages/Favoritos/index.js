//useState: criar e controlar variáveis reativas(que mudam e atualizam a tela)
//useEffect: para executar efeitos colaterais, como buscar dados ou acessar o localStorage
import { useEffect, useState } from "react";
import "./style.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Favoritos() {
  //Cria uma variável de estado chamada filmes, que começa como um array vazio [].
  //setFilmes é a função que você usa para atualizar esse estado.
  //Sempre que você chama setFilmes, o React re-renderiza o componente com os novos dados.
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    const minhaLista = localStorage.getItem("@primeflix");
    //motivo do []: JSON.parse(minhaLista) tenta pegar a lista salva, se não houver nada na lista resultado é null, undefined ou falsy
    // entao troca o valor final para um array vazio caso o resultado seja null, undefined ou falsy
    setFilmes(JSON.parse(minhaLista) || []);
  }, []);

  function excluirFilme(id) {
    //explicando com exemplo: se o id do filme que queremos excluir é 123
    // iremos filtrar dentro de filmes TODOS os ids que são diferentes do id 123
    // irá retornar todos os ids diferente de 123
    // com isso iremos atualizar a função setFilmes com o array filtroFilmes que filtro os ids
    // após isso na página não irá mais aparecer o filme, pois o retirmamos da lista
    // porém precisa atualizar o local storage tbm
    let filtroFilmes = filmes.filter((item) => {
      return item.id !== id;
    });
    setFilmes(filtroFilmes);
    localStorage.setItem("@primeflix", JSON.stringify(filtroFilmes));
    toast.success("Filme removido com sucesso!");
  }

  return (
    <div className="meus-filmes">
      <h1>Meus Filmes</h1>

      {filmes.length === 0 && (
        <span>Você não possui nenhum filme salvo! 😢</span>
      )}

      <ul>
        {filmes.map((item) => {
          return (
            <li key={item.id}>
              <span>{item.title}</span>
              <div>
                <Link to={`/filme/${item.id}`}>Ver detalhes</Link>
                <button onClick={() => excluirFilme(item.id)}>Excluir</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Favoritos;
