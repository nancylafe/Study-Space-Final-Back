import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Menu = sequelize.define(
  "Menu",
  {
    name: {
      type: DataTypes.STRING,
    },
    price: {
      type: DataTypes.FLOAT,
    },
    itemNumber: {
      type: DataTypes.INTEGER,
    },
    description: {
      type: DataTypes.STRING,
    },
    categoryId: {
      type: DataTypes.INTEGER,
    },
    image:{
      type:DataTypes.STRING
    }
  },
  {
    tableName: "menus",
    timestamps: true,
  }
);

Menu.associate = (models) => {
  Menu.belongsTo(models.Category, {
    foreignKey: "categoryId",
  });
};

export default Menu;