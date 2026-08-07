import Products from "./pages/Products";
import "./App.css";

function App() {
  return (
    <div className="app">

      <header>
        <h1>TechStore</h1>
        <p>Sistema de gerenciamento da loja</p>
      </header>

      <main>
        <Products />
      </main>

    </div>
  );
}

export default App;