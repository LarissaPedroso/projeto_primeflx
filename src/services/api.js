//biblioteca Axios, que é usada para fazer requisições HTTP (GET, POST, etc.)
import axios from "axios";

//https://api.themoviedb.org/3/movie/11'

const api = axios.create({
  //Define a URL base para todas as chamadas feitas com essa instância.
  //Assim, ao fazer api.get("movie/11"), o Axios usará automaticamente https://api.themoviedb.org/3/movie/11.
  //Ele serve para criar uma instância personalizada do Axios, com configurações que você quer usar em todas as requisições da sua aplicação.
  baseURL: "https://api.themoviedb.org/3/",
  //Define os cabeçalhos HTTP que serão enviados com cada requisição.
  headers: {
    //Envia um token de autenticação no formato Bearer.
    //Esse token é necessário para acessar os dados protegidos da API do TMDb.
    //Ele identifica e autoriza o usuário ou app que está fazendo a requisição.
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZGIzYjM4MjVlYzM3M2IwNWM5M2VjYTUyYzRmOGFhMiIsIm5iZiI6MTc2MDM2MzAwNi41NTAwMDAyLCJzdWIiOiI2OGVkMDFmZTgzZGRlMGE3ZGVkNjkwNjIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.TiMepDIMwi7U8EaTtzsUJTUZKbcNgLGeCt_AQYhGwcc",
    //Indica que a resposta esperada da API deve estar no formato JSON.
    accept: "application/json",
  },
});

export default api;
//exporta um único valor padrao de um módulo e o nome da importaçao pode ser alterado
// se fosse assim: export const soma = (a, b) => a + b; nao podemos alterar o nome
