import Category from '../models/category.js';


export async function getAllCategories(req, res) {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch categories',
      error: error.message
    });
  }
}

export async function createCategory(req, res) {
  try {
    console.log("BODY:", req.body);

    const category = await Category.create(req.body);

    console.log("CREATED:", category);

    res.status(201).json(category);
  } catch (error) {
    console.log("ERROR:", error);

    res.status(500).json({
      message: "Failed to create category",
      error: error.message
    });
  }
}

export async function updateCategory(req, res) {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    await category.update(req.body);

    res.json(category);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update category",
      error: error.message
    });
  }
}


export async function deleteCategory(req, res) {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    await category.destroy();

    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete category",
      error: error.message
    });
  }
}