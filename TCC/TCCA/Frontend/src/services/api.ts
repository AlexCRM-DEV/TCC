import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
});

// ====================
// CATEGORIAS
// ====================

export async function getCategories() {
  const response = await api.get("/categories");
  return response.data;
}

export async function createCategory(category: {
  name: string;
  description: string;
}) {
  const response = await api.post("/categories", category);
  return response.data;
}

export async function updateCategory(
  id: string,
  category: {
    name: string;
    description: string;
  }
) {
  const response = await api.put(`/categories/${id}`, category);
  return response.data;
}

export async function deleteCategory(id: string) {
  const response = await api.delete(`/categories/${id}`);
  return response.data;
}

export default api;