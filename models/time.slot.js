import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const TimeSlot = sequelize.define('TimeSlot', {
  time: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.STRING
  }
}, {
  modelName: 'TimeSlot',
});

export const associate = (models) => {
  TimeSlot.hasMany(models.Booking, {
    foreignKey: "timeSlotId"
  });
};

export default TimeSlot;