import context from '../context/AppContext.js';
import Types from '../models/TypesModel.js';


export function GetIndex(req, res) {
    context.Types.findAll()
        .then((results) => {
            const types  = results.map((results) => results.dataValues);
            res.render('types/index', {
                'page-title': 'Lista de Tipos',
                types: types,
                hasTypes: types.length > 0
            });

        })
        .catch((err) => {
            console.error('Error loading types:', err);
            return res.status(500).render('error', { 
                'page-title': 'Error', 
                error: err.message
            });
        });
}



export async function GetNew(req, res) {
    try {
        res.render('types/nuevo', {
            editMode: false, 
            'page-title': 'Nuevo Tipo',
            'page-description': 'Agrega un nuevo tipo de Pokémon.'
        });
    } catch (err) {
        console.error('Error loading form:', err);
        return res.status(500).render('error', { 
            'page-title': 'Error', 
            error: err.message
        });
    }
}

export async function PostNew(req, res) {
    try {
        const { primaryType, secondaryType } = req.body;
        
        await context.Types.create({
            primaryType,
            secondaryType: secondaryType || primaryType  
        });
        
        res.status(200).redirect('/types');
    } catch (err) {
        console.error('Error creating type:', err);
        return res.status(500).render('error', { 
            'page-title': 'Error', 
            error: err.message
        });
    }
}

export async function Edit(req, res) {
    try {
        const id = req.params.typeId;
        
        const type = await context.Types.findOne({ where: { id: id } });
        
        if (!type) {
            return res.status(404).render('404', { 
                'page-title': 'Tipo no encontrado'
            });
        }
        
        res.render('types/nuevo', { 
            editMode: true,
            type: type,
            'page-title': `Actualizar Tipo: ${type.primaryType}`,
            'page-description': 'Actualiza la información del tipo.'
        });
    } catch (err) {
        console.error('Error loading type for edit:', err);
        return res.status(500).render('error', { 
            'page-title': 'Error', 
            error: err.message
        });
    }
}

export async function PostEdit(req, res) {
        const { typeId, primaryType, secondaryType } = req.body;

    context.Types.findOne({where: {id:typeId }})
        .then((results) => {
            if(!results)
            {     return res.status(404).render('404', {
                'page-title': 'Tipo no encontrado'
            });}
            
        context.Types.update({
            primaryType: primaryType,
            secondaryType: secondaryType || primaryType
        }, { where: { id: typeId } }).then(() => {

            res.redirect('/types');
                });
            })
        .catch((err) => {
            console.error('Error loading types:', err);
            return res.status(500).render('error', { 
                'page-title': 'Error', 
                error: err.message
            });
        });
}

export async function Delete(req, res) {
    const typeId = req.body.typeId;

    context.Types.findOne({where: {id:typeId }})
        .then((results) => {
            if(!results){
                return res.redirect("/types")
            }

        context.Types.destroy({ where: { id: typeId } }).then(() => {
            return  res.redirect('/types');
                });
        })
        .catch((err) => {
            return res.status(500).render('error', { 
                'page-title': 'Error', 
                error: err.message
            });
        });
}