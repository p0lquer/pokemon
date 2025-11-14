import connection from '../utils/DBcontext.js';
import { DataTypes } from "sequelize";

const Region = connection.define("Region", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
},
    {
        tableName: 'Regions',
    }

);

export default Region;