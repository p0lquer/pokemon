import connection from '../utils/DBcontext.js';
import { DataTypes } from "sequelize";

const Types = connection.define("Types", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    primaryType: {
        type: DataTypes.STRING,
        allowNull: false
},
    secondaryType: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'Types',
});

export default Types;