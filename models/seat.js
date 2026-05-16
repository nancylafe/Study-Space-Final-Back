'use strict';
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js'; // عدّل المسار

const Seat = sequelize.define('Seat', {
  seatNumber: {
    type: DataTypes.INTEGER
  },
  status: {
    type: DataTypes.STRING
  }
}, {
  modelName: 'Seat',
});

export const associate = (models) => {
  Seat.hasMany(models.Booking, {
    foreignKey: "seatId"
  });
};

export default Seat;