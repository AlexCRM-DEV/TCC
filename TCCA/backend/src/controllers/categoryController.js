import Category from "../models/Category.js";

// GET - listar categorias
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar categorias",
      error: error.message
    });
  }
};

// GET - buscar categoria por ID
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Categoria não encontrada"
      });
    }

    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar categoria",
      error: error.message
    });
  }
};

// POST - criar categoria
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        message: "Nome e descrição são obrigatórios"
      });
    }

    const category = await Category.create({
      name,
      description
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao criar categoria",
      error: error.message
    });
  }
};

// PUT - atualizar categoria
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!category) {
      return res.status(404).json({
        message: "Categoria não encontrada"
      });
    }

    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao atualizar categoria",
      error: error.message
    });
  }
};

// DELETE - excluir categoria
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Categoria não encontrada"
      });
    }

    res.status(200).json({
      message: "Categoria excluída com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao excluir categoria",
      error: error.message
    });
  }
};