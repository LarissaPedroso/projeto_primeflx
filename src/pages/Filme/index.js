import { useEffect, useState } from "react";
// useParams: pega o ID do filme da URL.
//useNavigate: permite redirecionar o usuário para outra página.
import { useParams, useNavigate } from "react-router-dom";
import "./filme-info.css";
import api from "../../services/api";
//importa o toast para mostar mensagens de alerta
import { toast } from "react-toastify";

function Filme() {
  //useParams() retorna um objeto com todos os parâmetros da URL.
  //Exemplo: se a URL for /filme/123, o objeto será { id: "123" }.
  //const { id } = useParams(); usa desestruturação para pegar só o valor de id desse objeto.
  const { id } = useParams();
  const navigate = useNavigate();

  // usamos o {} porque a api retorna um objeto
  const [filme, setFilme] = useState({});
  //cria um estado loading que começa como true, serve para mostrar que a tela está carregando
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFilme() {
      //é uma função que não executa tudo de uma vez — ela pode esperar por tarefas demoradas (como buscar dados de uma API) sem travar o resto do código
      // funcoes assincronas permite usar o await que espera respostas de promessas (como chamadas de API)
      await api
        .get(`/movie/${id}`, {
          //params = parâmetros da requisição
          params: {
            api_key: "0db3b3825ec373b05c93eca52c4f8aa2",
            language: "pt-BR",
          },
        })
        //quando a requisição da certo o .then recebe a resposta
        .then((response) => {
          //response.data contém os dados do filme
          setFilme(response.data);
          //indica que os dados chegaram e não estamos mais carregando.
          setLoading(false);
        })
        // se a requisição falhar o .catch é chamado e redireciona para pag home
        .catch(() => {
          //motivo do replace true: Faça a navegação, mas substitua a página atual no histórico do navegador.
          // sem o replace: O usuário pode clicar no botão "voltar" e voltar para a página com erro.
          navigate("/", { replace: true });
          return;
        });
    }
    loadFilme();
    //Quando essa tela for fechada, limpe o que foi iniciado aqui.
    //como ela está vazia, nenhuma ação será executada.
    return () => {};
    //Execute o código dentro do useEffect sempre que navigate ou id mudarem
  }, [navigate, id]); //passar na dependencia do use effect

  function salvarFilme() {
    const minhaLista = localStorage.getItem("@primeflix");
    let filmesSalvos = JSON.parse(minhaLista) || [];

    const hasFilme = filmesSalvos.some(
      //é um método que percorre o array e retorna true se pelo menos um item atender à condição.
      (filmesSalvos) => filmesSalvos.id === filme.id
    ); //compara o id de cada filme salvo com o id do filme atual.
    //Veja se existe algum filme na lista que tenha o mesmo id do filme atual.
    // se encontrar true, se não encontrar false

    if (hasFilme) {
      toast.warn("Este filme já está na sua lista!");
      return;
    }
    //se hasFilme for true ele dá o return e naoe excuta o cod abaixo
    filmesSalvos.push(filme);
    localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
    toast.success("Filme salvo com sucesso!");
  }

  if (loading) {
    return (
      <div className="filme-info">
        <h1>Carregando detalhes</h1>
      </div>
    );
  }

  return (
    <div className="filme-info">
      {/*usamos o {} porque queremos dizer que Aqui dentro tem JavaScript, não texto comum.*/}
      <h1>{filme.title}</h1>
      <img
        src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`}
        alt={filme.title}
      />
      <h3>Sinopse</h3>
      <span>{filme.overview}</span>

      <strong>Avaliação: {filme.vote_average}. / 10</strong>

      <div className="area-buttons">
        <button onClick={salvarFilme}>Salvar</button>
        <button>
          <a
            target="blank"
            rel="external"
            href={`https://youtube.com/results?search_query=${filme.title} Trailer`}
          >
            Trailer
          </a>
        </button>
      </div>
    </div>
  );
}

export default Filme;
