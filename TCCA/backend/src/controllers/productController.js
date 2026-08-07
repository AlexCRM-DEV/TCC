import Product from "../models/Product.js";

// GET - listar produtos
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category");

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar produtos",
      error: error.message
    });
  }
};

// GET - buscar produto por ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");

    if (!product) {
      return res.status(404).json({
        message: "Produto não encontrado"
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar produto",
      error: error.message
    });
  }
};

// POST - criar produto
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;

    if (!name || !description || price === undefined || stock === undefined || !category) {
      return res.status(400).json({
        message: "Preencha todos os campos obrigatórios"
      });
    }

    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao criar produto",
      error: error.message
    });
  }
};

// PUT - atualizar produto
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Produto não encontrado"
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao atualizar produto",
      error: error.message
    });
  }
};

// DELETE - excluir produto
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Produto não encontrado"
      });
    }

    res.status(200).json({
      message: "Produto excluído com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao excluir produto",
      error: error.message
    });
  }
};