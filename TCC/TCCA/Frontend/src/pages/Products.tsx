import { useEffect, useState } from "react";
import api from "../services/api";

interface Category {
  _id: string;
  name: string;
}

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: Category;
}

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  // Mensagem que aparece dentro do site
  const [message, setMessage] = useState("");

  // Produto que está aguardando confirmação de exclusão
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
      setMessage("Erro ao carregar os produtos.");
    }
  };

  const loadCategories = async () => {
    try {
      const response = await api.get("/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Erro ao buscar categorias:", error);
      setMessage("Erro ao carregar as categorias.");
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const clearForm = () => {
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setCategory("");
    setEditingId(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!name || !description || !price || !stock || !category) {
      setMessage("Preencha todos os campos obrigatórios.");
      return;
    }

    try {
      const productData = {
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        category
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, productData);

        setMessage("Produto atualizado com sucesso!");
      } else {
        await api.post("/products", productData);

        setMessage("Produto cadastrado com sucesso!");
      }

      clearForm();
      loadProducts();

    } catch (error) {
      console.error("Erro ao salvar produto:", error);

      setMessage("Erro ao salvar o produto.");
    }
  };

  const handleEdit = (product: Product) => {
    setEditingId(product._id);
    setName(product.name);
    setDescription(product.description);
    setPrice(String(product.price));
    setStock(String(product.stock));

    if (product.category) {
      setCategory(product.category._id);
    }

    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Abre a confirmação dentro do site
  const handleDelete = (id: string) => {
    setProductToDelete(id);
  };

  // Confirma a exclusão
  const confirmDelete = async () => {
    if (!productToDelete) {
      return;
    }

    try {
      await api.delete(`/products/${productToDelete}`);

      setMessage("Produto excluído com sucesso!");

      setProductToDelete(null);

      loadProducts();

    } catch (error) {
      console.error("Erro ao excluir produto:", error);

      setMessage("Erro ao excluir produto.");

      setProductToDelete(null);
    }
  };

  // Cancela a exclusão
  const cancelDelete = () => {
    setProductToDelete(null);
  };

  return (
    <div className="products-page">

      <h1>Produtos</h1>

      {/* MENSAGEM DO SISTEMA */}
      {message && (
        <div className="system-message">
          {message}

          <button
            type="button"
            onClick={() => setMessage("")}
          >
            ×
          </button>
        </div>
      )}

      {/* FORMULÁRIO */}
      <form onSubmit={handleSubmit}>

        <h2>
          {editingId
            ? "Editar produto"
            : "Cadastrar produto"}
        </h2>

        <input
          type="text"
          placeholder="Nome do produto"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
        />

        <textarea
          placeholder="Descrição"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
        />

        <input
          type="number"
          placeholder="Preço"
          step="0.01"
          value={price}
          onChange={(event) =>
            setPrice(event.target.value)
          }
        />

        <input
          type="number"
          placeholder="Estoque"
          value={stock}
          onChange={(event) =>
            setStock(event.target.value)
          }
        />

        <select
          value={category}
          onChange={(event) =>
            setCategory(event.target.value)
          }
        >
          <option value="">
            Selecione uma categoria
          </option>

          {categories.map((item) => (
            <option
              key={item._id}
              value={item._id}
            >
              {item.name}
            </option>
          ))}
        </select>

        <button type="submit">
          {editingId
            ? "Salvar alterações"
            : "Cadastrar produto"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={clearForm}
          >
            Cancelar edição
          </button>
        )}

      </form>

      {/* LISTA DE PRODUTOS */}
      <h2>Produtos cadastrados</h2>

      {products.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        <div className="product-list">

          {products.map((product) => (

            <div
              className="product-card"
              key={product._id}
            >

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <p>
                <strong>
                  R$ {product.price.toFixed(2)}
                </strong>
              </p>

              <p>
                Estoque: {product.stock}
              </p>

              <p>
                Categoria:{" "}
                {product.category
                  ? product.category.name
                  : "Sem categoria"}
              </p>

              <button
                onClick={() => handleEdit(product)}
              >
                Editar
              </button>

              <button
                onClick={() =>
                  handleDelete(product._id)
                }
              >
                Excluir
              </button>

            </div>

          ))}

        </div>
      )}

      {/* CONFIRMAÇÃO DE EXCLUSÃO */}
      {productToDelete && (
        <div className="confirmation-overlay">

          <div className="confirmation-box">

            <h2>Excluir produto?</h2>

            <p>
              Tem certeza que deseja excluir este
              produto?
            </p>

            <div className="confirmation-buttons">

              <button
                type="button"
                onClick={cancelDelete}
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={confirmDelete}
              >
                Sim, excluir
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Products;