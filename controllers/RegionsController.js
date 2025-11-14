import Region from '../models/RegionModel.js';
import context from '../context/AppContext.js';

export  function GetIndex(req, res) {

        context.Region.findAll()
        .then((result)=>{
            const regions = result.map((res)=> res.dataValues)
        
            res.render('regions', {
                regions: regions,
                hasRegions: regions.length > 0,
            'page-title': 'Lista de Regiones',
        });
        }).catch((err)=>{
            console.error('Error loading regions:', err);
            return res.status(500).render('error', { 
                'page-title': 'Error', 
                error: err.message
            });
        });
    }


export  function GetNew(req, res) {
     context.Region.findAll()
        .then((result)=>{
            const regions = result.map((res)=> res.dataValues)
        
            res.render('regions/nuevo', {
                regions: regions,
                editMode: false,
                hasRegions: regions.length > 0,
            'page-title': 'Nueva Región',
            'page-description': 'Agrega una nueva región.'
        });
        }).catch((err)=>{
            console.error('Error loading regions:', err);
            return res.status(500).render('error', { 
                'page-title': 'Error', 
                error: err.message
            });
        });
    }


export async function PostNew(req, res) {
    try {
        const { name, description } = req.body;

        await Region.create({
            name,
            description: description || null
        });

        res.redirect('/regions');
    } catch (err) {
        console.error('Error creating region:', err);
        return res.status(500).render('error', { 
            'page-title': 'Error', 
            error: err.message
        });
    }
}

    


export async function Edit(req, res) {
    try {
        const id = req.params.regionId;
        
        const region = await Region.findByPk(id);

        if (!region) {
            return res.status(404).render('404', { 
                'page-title': 'Región no encontrada'
            });
        }

        res.render('regions/nuevo', { 
            editMode: true,
            'page-title': `Actualizar Región: ${region.name}`,
            region,
            'page-description': 'Actualiza la información de la región.'
        });
    } catch (err) {
        console.error('Error loading region for edit:', err);
        return res.status(500).render('error', { 
            'page-title': 'Error', 
            error: err.message
        });
    }
}

export async function PostEdit(req, res) {
    try {
        const { regionId, name, description } = req.body;

        const region = await Region.findByPk(regionId);

        if (!region) {
            return res.status(404).render('404', {
                'page-title': 'Región no encontrada'
            });
        }

        await region.update({
            name,
            description: description || null
        });

        res.redirect('/regions');
    } catch (err) {
        console.error('Error updating region:', err);
        return res.status(500).render('error', {
            'page-title': 'Error',
            error: err.message
        });
    }
}

export async function Delete(req, res) {
    try {
        const id = req.body.regionId;

        const region = await Region.findByPk(id);

        if (!region) {
            return res.status(404).render('404', {
                'page-title': 'Región no encontrada'
            });
        }

        await region.destroy();
        res.redirect('/regions');
    } catch (err) {
        console.error('Error deleting region:', err);
        return res.status(500).render('error', {
            'page-title': 'Error',
            error: err.message
        });
    }
}

