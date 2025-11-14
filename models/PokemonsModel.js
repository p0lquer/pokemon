
import path from 'path';
import { projectRoot } from '../utils/path.js';
import { DataTypes } from 'sequelize';
import connection from '../utils/DBcontext.js';

const Pokemons = connection.define('Pokemons', {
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
    primaryType: {  
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Types',
            key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    },
    secondaryType: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'Types',
            key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    },
    regionId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Regions',
            key: 'id'
        }
    },
    imgUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        get() { 
            const rawValue = this.getDataValue('imgUrl');
            if (rawValue) {
                return path.join(projectRoot, 'images', rawValue);
            }
            return null;
        }
    }
}, {
    tableName: 'Pokemons',
});

export default Pokemons;