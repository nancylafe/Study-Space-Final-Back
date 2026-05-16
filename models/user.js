import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING
  },
  email: {
    type: DataTypes.STRING
  },
  phoneNumber: {
    type: DataTypes.STRING
  },
  password: {
    type: DataTypes.STRING
  },
  role:{
    type:DataTypes.ENUM("user",'admin'),
    defaultValue:'user'
  }
}, {
  modelName: 'User',
  tableName: 'Users',
});

export default User;