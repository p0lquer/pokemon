
document.addEventListener('DOMContentLoaded', function() {
    const deleteForms = document.querySelectorAll('.delete-type-form');
    
    deleteForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const typeName = this.querySelector('input[name="typeName"]').value;
            const confirmed = confirm(`¿Estás seguro de que quieres eliminar el tipo "${typeName}"?\n\nEsta acción no se puede deshacer.`);
            
            if (!confirmed) {
                e.preventDefault();
            }
        });
    });
});


    document.addEventListener('DOMContentLoaded', function() {
    const deleteForms = document.querySelectorAll('.delete-region-form');
    
    deleteForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const regionName = this.querySelector('input[name="regionName"]').value;
            const confirmed = confirm(`¿Estás seguro de que quieres eliminar la región "${regionName}"?\n\nEsta acción no se puede deshacer.`);
            
            if (!confirmed) {
                e.preventDefault();
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const deleteForms = document.querySelectorAll('.delete-pokemon-form');
    
    deleteForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const pokemonName = this.querySelector('input[name="pokemonName"]').value;
            const confirmed = confirm(`¿Estás seguro de que quieres eliminar el Pokémon "${pokemonName}"?\n\nEsta acción no se puede deshacer.`);
            
            if (!confirmed) {
                e.preventDefault();
            }
        });
    });
});

