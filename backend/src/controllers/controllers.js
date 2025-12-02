import ProductModel from "../models/model.js";

export const getProducts = async (req, res) => {
  try {
    const response = await ProductModel.find({});
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await ProductModel.findById(id);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const response = await ProductModel.create(req.body);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await ProductModel.findByIdAndUpdate(id, req.body);
    console.log(response);

    if (!response) {
      return res.status(404).json({ message: "Product not found" });
    }

    const updatedProduct = await ProductModel.findById(id);
    console.log(updatedProduct);
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await ProductModel.findByIdAndDelete(id);

    if (!response) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
