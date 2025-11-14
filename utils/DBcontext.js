import { Sequelize } from "sequelize";
import { projectRoot } from "./path.js";
import path from 'path';

const connection = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(projectRoot, 'database', 'poke.sqlite'),
    logging: false
});

export default connection;