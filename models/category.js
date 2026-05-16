import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Category = sequelize.define(
  "Category",
  {
    name: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "categories",
    timestamps: true,
  }
);

Category.associate = (models) => {
  Category.hasMany(models.Menu, {
    foreignKey: "categoryId",
  });
};

export default Category;