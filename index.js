import dotenv from 'dotenv'
dotenv.config()
import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';

import categoryRoutes from './routes/categoryRoutes.js';
import menuRoutes from './routes/menuRoutes.js';
import userRoutes from './routes/userRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import seatRoutes from './routes/seatRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import timeSlotRoutes from './routes/timeSlotRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running');
});

app.use('/categories', categoryRoutes);
app.use('/menus', menuRoutes);
app.use('/users', userRoutes);
app.use('/payments', paymentRoutes);
app.use('/seats', seatRoutes);
app.use('/bookings', bookingRoutes);
app.use('/timeslots', timeSlotRoutes);
app.use('/orders', orderRoutes);
async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({alter:true});

    console.log('MySQL connected with Sequelize');

    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.log('Failed to connect to database:', error.message);
  }
}

startServer();