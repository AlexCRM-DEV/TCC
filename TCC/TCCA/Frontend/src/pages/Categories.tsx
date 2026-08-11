import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/api";

interface Category {
  _id: string;
  name: string;
  description: string;
}

function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  const [message, setMessage] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error(error);
      setMessage("Erro ao carregar categorias.");
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !description.trim()) {
      setMessage("Preencha todos os campos obrigatórios.");
      return;
    }

    try {
      if (editingId) {
        await updateCategory(editingId, {
          name,
          description,
        });

        setMessage("Categoria atualizada com sucesso!");
      } else {
        await createCategory({
          name,
          description,
        });

        setMessage("Categoria cadastrada com sucesso!");
      }

      setName("");
      setDescription("");
      setEditingId(null);

      await loadCategories();
    } catch (error) {
      console.error(error);
      setMessage("Erro ao salvar categoria.");
    }
  }

  function handleEdit(category: Category) {
    setEditingId(category._id);
    setName(category.name);
    setDescription(category.description);

    setMessage("");
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir esta categoria?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteCategory(id);

      setMessage("Categoria excluída com sucesso!");

      await loadCategories();
    } catch (error) {
      console.error(error);
      setMessage("Erro ao excluir categoria.");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setDescription("");
    setMessage("");
  }

  return (
    <section className="products-page">
      <h1>Categorias</h1>

      {message && (
        <div className="system-message">
          <span>{message}</span>

          <button onClick={() => setMessage("")}>
            ×
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <h2>
          {editingId ? "Editar categoria" : "Cadastrar categoria"}
        </h2>

        <input
          type="text"
          placeholder="Nome da categoria"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <textarea
          placeholder="Descrição da categoria"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button type="submit">
          {editingId ? "Salvar alterações" : "Cadastrar categoria"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancelar edição
          </button>
        )}
      </form>

      <h2>Categorias cadastradas</h2>

      {categories.length === 0 ? (
        <p>Nenhuma categoria cadastrada.</p>
      ) : (
        <div className="product-list">
          {categories.map((category) => (
            <div className="product-card" key={category._id}>
              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <button onClick={() => handleEdit(category)}>
                Editar
              </button>

              <button onClick={() => handleDelete(category._id)}>
                Excluir
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Categories;