import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Booking = sequelize.define(
  "Booking",
  {
    date: {
      type: DataTypes.DATE,
    },
    people: {
      type: DataTypes.INTEGER,
    },
    seatId: {
      type: DataTypes.INTEGER,
    },
    timeSlotId: {
      type: DataTypes.INTEGER,
    },
  },
  {
    tableName: "bookings",
    timestamps: true,
  }
);

Booking.associate = (models) => {
  Booking.belongsTo(models.Seat, {
    foreignKey: "seatId",
  });

  Booking.belongsTo(models.TimeSlot, {
    foreignKey: "timeSlotId",
  });
};

export default Booking;