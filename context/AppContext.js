import connection from "../utils/DBcontext.js";
import  Pokemons  from "../models/PokemonsModel.js";
import  Region  from "../models/RegionModel.js";
import  Types  from "../models/TypesModel.js";

//initialize sequelize connection
connection.authenticate()
.then(()=>{
  console.log('Database connection has been stablished')
})
.catch((err)=> {
  console.error('Unable to connect to the database:', err);
}
)

// Define associations
Pokemons.belongsTo(Types, { as: "primaryTypeData", foreignKey: "primaryType" });
Pokemons.belongsTo(Types, { as: "secondaryTypeData", foreignKey: "secondaryType" });


Types.hasMany(Pokemons, { as: "primaryTypePokemons", foreignKey: "primaryType" });
Types.hasMany(Pokemons, { as: "secondaryTypePokemons", foreignKey: "secondaryType" });


Region.hasMany(Pokemons, {
    foreignKey: 'regionId',})
  Pokemons.belongsTo(Region, {
    foreignKey: 'regionId',})



export default{
    sequelize: connection,
    Pokemons,
    Region,
    Types
}
