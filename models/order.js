import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Order = sequelize.define('Order', {
    
    items:{

        type: DataTypes.JSON,
        allowNull:false,
    },
    total:{
        type:DataTypes.FLOAT,
        allowNull:false,
    },
    status:{
        type:DataTypes.ENUM("PENDING","PREPARING","COMPLETED","CANCELLED"),
        allowNull:false,
        defaultValue:'PENDING',
    },
    userId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        references:{
            model:"users",
            key:"id",
        }
    }
},{
    tableName:"Orders",
    timestamps:true,
});

export default Order;