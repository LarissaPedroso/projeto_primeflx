import "./style.css";
//o react-router-dom exporta várias coisas (como BrowserRouter, Route, Link, NavLink, etc.), e você está escolhendo apenas o Link, que é uma exportação nomeada.
import { Link } from "react-router-dom";

function Header() {
  return (
    //cabeçalho do site
    <header>
      {/*Link é usado para navegação entre páginas sem recarregar o site (SPA — Single Page Application).
      //É como uma <a href="...">, mas mais inteligente e rápida.  */}
      <Link className="logo" to="/">
        Prime Flix
      </Link>
      <Link className="favoritos" to="/favoritos">
        Meus Filmes
      </Link>
    </header>
  );
}

export default Header;
