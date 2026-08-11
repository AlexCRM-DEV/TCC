import { useState } from "react";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Users from "./pages/Users";
import "./App.css";

function App() {
  const [page, setPage] = useState("products");

  return (
    <div className="app">

      <header>
        <h1>TechStore</h1>
        <p>Sistema de gerenciamento da loja</p>

        <nav>
          <button
            className={page === "products" ? "active" : ""}
            onClick={() => setPage("products")}
          >
            Produtos
          </button>

          <button
            className={page === "categories" ? "active" : ""}
            onClick={() => setPage("categories")}
          >
            Categorias
          </button>

          <button
            className={page === "users" ? "active" : ""}
            onClick={() => setPage("users")}
          >
            Usuários
          </button>
        </nav>
      </header>

      <main>
        {page === "products" && <Products />}

        {page === "categories" && <Categories />}

        {page === "users" && <Users />}
      </main>

    </div>
  );
}

export default App;