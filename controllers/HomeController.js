
import context from '../context/AppContext.js';

export async function GetHome(req, res) {
    
        context.Pokemons.findAll().then((result)=> {
        res.render('home/home', {
            'page-title': 'Pokémon Home',
            pokemons: result
        });
    }).catch((err)=>{
        return res.status(400).render('Error',{
            error: err.message
    })
    })

    
}

