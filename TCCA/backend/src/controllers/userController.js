import User from "../models/User.js";

// GET - listar usuários
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar usuários",
      error: error.message
    });
  }
};

// GET - buscar usuário por ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado"
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar usuário",
      error: error.message
    });
  }
};

// POST - criar usuário
export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Nome, email e senha são obrigatórios"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Este email já está cadastrado"
      });
    }

    const user = await User.create({
      name,
      email,
      password
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao criar usuário",
      error: error.message
    });
  }
};

// PUT - atualizar usuário
export const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado"
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao atualizar usuário",
      error: error.message
    });
  }
};

// DELETE - excluir usuário
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado"
      });
    }

    res.status(200).json({
      message: "Usuário excluído com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao excluir usuário",
      error: error.message
    });
  }
};