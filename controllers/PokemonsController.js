import context from '../context/AppContext.js';

export async function GetIndex(req, res) {
        context.Pokemons.findAll()
.then((results) => {
                res.render('pokemons/index', {
                    'page-title': 'Lista de Pokemons',
                    pokemons: results
                });
            })
            .catch((err) => {
                console.error('Error loading pokemons:', err);
                return res.status(500).render('error', { 
                    'page-title': 'Error', 
                    error: err.message
                });
            });            
}

export async function GetNew(req, res) {
        context.Region.findAll().then((regions)=>{
        context.Types.findAll().then((types)=>{
        res.render('pokemons/nuevo', {
            editMode: false, 
            'page-title': 'Nuevo Pokémon',
            'page-description': 'Agrega un nuevo Pokémon a tu colección.',
            regions: regions,
            types: types
        });
    })
}).catch((err)=>   {
    console.error('Error loading form data:', err);
    res.status(500).render('error', {
        'page-title': 'Error', 
                    error: err.message
                });
})  
}


export async function PostNew(req, res) {

        const { name, primaryType, secondaryType, regionId, imgUrl } = req.body;

        context.Pokemons.create({
            name,
            primaryType,
            secondaryType,
            regionId,
            imgUrl: imgUrl
        }).then((result)=>{
        res.status(200).redirect('/pokemons');
        result
        }).catch((err)=>{
            console.error('Error creating pokemon:', err);
        })
}

export async function Edit(req, res) {
    try {
        const id = req.params.pokemonId;
        const pokemon = await context.Pokemons.findOne({ where: { id: id } });
        
        if (!pokemon) {
            return res.status(404).render('404', { 
                'page-title': 'Pokémon no encontrado'
            });
        }

        const regions = await context.Region.findAll();
        const types = await context.Types.findAll();

        res.render('pokemons/nuevo', { 
            editMode: true,
            'page-title': `Actualizar Pokémon: ${pokemon.name}`,
            pokemon,
            regions,
            types,
            'page-description': 'Actualiza la información del Pokémon.'
        });
    } catch (err) {
        console.error('Error loading pokemon for edit:', err);
        return res.status(500).render('error', { 
            'page-title': 'Error', 
            error: err.message
        });
    }
}

export async function PostEdit(req, res) {
    try {
        const { pokemonId, name, primaryType, secondaryType, regionId, imgUrl } = req.body;

        const pokemon = await context.Pokemons.findByPk(pokemonId);

        if (!pokemon) {
            return res.status(404).render('404', {
                'page-title': 'Pokémon no encontrado'
            });
        }

        await pokemon.update({
            name,
            primaryType,
            secondaryType: secondaryType || null,
            regionId,
            imgUrl: imgUrl || null
        });

        res.redirect('/pokemons');
    } catch (err) {
        console.error('Error updating pokemon:', err);
        return res.status(500).render('error', {
            'page-title': 'Error',
            error: err.message
        });
    }
}

export async function Delete(req, res) {
    try {
        const id = req.body.pokemonId;

        const pokemon = await context.Pokemons.findByPk(id);

        if (!pokemon) {
            return res.status(404).render('404', {
                'page-title': 'Pokémon no encontrado'
            });
        }

        await pokemon.destroy();
        res.redirect('/pokemons');
    } catch (err) {
        console.error('Error deleting pokemon:', err);
        return res.status(500).render('error', {
            'page-title': 'Error',
            error: err.message
        });
    }
}

