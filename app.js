import express from 'express';
import {engine} from 'express-handlebars';
import path from 'path';
import {projectRoot} from './utils/path.js';
import homeRoutes from './routes/home-router.js';
import pokemonsRoutes from './routes/pokemons-router.js';
import regionRoutes from './routes/region-router.js';
import typeRoutes from './routes/types-router.js';
import context from './context/AppContext.js'; 

const app = express();

app.engine('hbs', engine({
    layoutsDir: "views/layouts",
    defaultLayout: 'layout',
    extname: 'hbs',
    runtimeOptions: {
        allowProtoPropertiesByDefault: true,
        allowProtoMethodsByDefault: true
    },
    helpers: {
        section: function(name, options){
            if(!this._sections) this._sections = {};
            this._sections[name] = options.fn(this);
            return null;
        },
        eq: function (a, b) {
            return a === b;
        },
        or: function (a, b) {
            return a || b;
        }
    }
}));


app.set('view engine', 'hbs');
app.set('views', 'views');

// Middleware to parse form data
app.use(express.urlencoded());
// app.use(express.json());

// Serve static files from the public directory

app.use(express.static(path.join(projectRoot, 'public')));

//routes
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

app.use(homeRoutes);
app.use('/pokemons', pokemonsRoutes);
app.use('/regions', regionRoutes);
app.use('/types', typeRoutes);

app.use((req, res) => {
    res.status(404).render('404', {"page-title": '404 - Not Found'});
});



context.sequelize
    .sync() 
    // Sync database tables without dropping, 
    // use { force: true } to drop and recreate,
    //  use {alter: true} to adjust tables to models
    .then(() => {
        app.listen(3000, () => {
            console.log('Server is running on http://localhost:3000');
        });
    })
    .catch((err) => {
        console.error('Error synchronizing database:', err);
    });


