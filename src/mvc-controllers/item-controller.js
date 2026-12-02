import { ResponseManager, ErrorTypes  } from '#tools';
import ItemModel from '#mvc-models/item-model.js';
import ItemView from '#mvc-views/item-view.js';
import PROBLEMS from '#configurations/problems.js';
import { parseMultipart } from '#tools';
import { FileManager } from '#tools';
import { UPLOAD_LIMIT, UPLOAD_ALLOWED_TYPES } from '#configurations/constant.js';
import { FOLDERS } from '#configurations/folders.js';
import Validator from '../tools/validator.js';
import { VALIDATOR_TYPES } from '../configurations/constant.js';

const ItemController = {

    index: async (req, res) => {

        try {

            const allowedColumns = ['price'];
            const allowedOrders = ['asc', 'desc'];            
            let sortData = {};

            const allowedCategories = ['Acier', 'Aluminium', 'Cuivre'];
            let filterData = {};
            
            

            const query = res.locals.url.query ?? {};
            

            if (Object.hasOwn(query, 'sort') && allowedColumns.includes(query.sort)) {

                const value = Object.hasOwn(query, 'order') && allowedOrders.includes(query.order) ? query.order : 'asc';
                sortData[query.sort] = value;

            }

            if (Object.hasOwn(query, 'category')) {
                if(allowedCategories.includes(query.category))
                    filterData.category = query.category;
                else{
                    ResponseManager.problem(req, res, PROBLEMS.VALIDATION_FAILED, {
                        message: 'Catégorie invalide'
                    });

                    return false;
                }
            } 

            const item = await ItemModel.selectAll(filterData, sortData);

            ResponseManager.send(req, res, 200, ItemView.collection(item));
            return true;

            // ResponseManager.problem(req, res, PROBLEMS.SERVICE_UNAVAILABLE, 'Service Unavailable');
            // return false;

        } catch (err) {
            
            throw err;
        
        }        

    },
    
    show: async (req, res) => {

        try {

            const id = res.locals.url.params.id;

            const product = await ItemModel.selectById(id);
            
            if (product) {
                ResponseManager.send(req, res, 200, ItemView.single(product));
                return true;
            }

            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Ressouce does not exists');
            return false;

        } catch (err) {

            if (err instanceof ErrorTypes.DatabaseError) {
                
                res.statusCode = 503;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Service Unavailable');
                return false;

            }

            throw err;
            
        }        
        
    },

    create: async (req, res) => {

        /* 
        Étape #1 
        On récupère les données brutes de la requête
        Un GUID est créé pour chaun des fichiers
        Les fichiers seront déposés sous 'tmp' avec un GUID comme nom de fichier
        Le nom du fichier sera nettoyé avec FileManager.sanitizeFileName
        Les VRAI types sont validés
        La taille et autres contraintes seront appliquées
        */
        try {

            // Dépôt des données dans res.locals.body et res.locals.files
            await parseMultipart(req, res, UPLOAD_LIMIT, UPLOAD_ALLOWED_TYPES, FOLDERS.TMP);

        } catch (err) {

            if (err instanceof ErrorTypes.MimeTypeError) {
                
                ResponseManager.problem(req, res, PROBLEMS.UNSUPPORTED_MEDIA_TYPE,
                    err.message // ajouter les types acceptés
                );

                return false;

            }

            if (err instanceof ErrorTypes.FileSizeError) {
                
                ResponseManager.problem(req, res, PROBLEMS.CONTENT_TOO_LARGE,
                    err.message // ajouter les contraintes
                );

                return false;

            }

            throw err;

        }

        
        /* 
        Étape #2
        On valide les données
        Si une erreur de validation, on supprime les fichiers temporaires dans /tmp
        */
        try {

            const product = res.locals.body;
            product.picture = res.locals.files.picture?.filename ?? null;
            
            const err = Validator.validate(product, {

                name: { required: true, type: VALIDATOR_TYPES.STRING },
                picture: { required: true, type: VALIDATOR_TYPES.STRING },
                price: { required: true, type: VALIDATOR_TYPES.FLOAT, min: 1 },

            });

            if(Object.keys(err).length > 0) {

                // Supprimer les fichiers temporaires
                await FileManager.deleteRequestTempFiles(FOLDERS.TMP, res.locals.files);
                
                ResponseManager.problem(req, res, PROBLEMS.VALIDATION_FAILED,
                    "Fields are missing or values are invalid.",
                    {
                        errors : err
                    }
                );

                return false;

            } 

        } catch (err) {

            throw err;

        }


        /*
        Étape #3
        Traitement supplémentaires sur les fichiers
        Analyse menaces
        Validation de fichier ayant le même nom
        Déplacement des fichiers de 'tmp' à 'public'

        Par simplicité nous allons déposer dans public avec le nom original
        */

        try{

            // Si le téléversement avait plus d'un fichier nous ferions plusieurs 'move'
            await FileManager.move(FOLDERS.TMP, res.locals.files.picture.tempFilename, FOLDERS.PUBLIC, res.locals.files.picture.filename);
        
        } catch (err) {

            throw err;

        }

        /*
        Étape #4
        On insère les données dans la BD
        */
        try {
            
            const data = res.locals.body;
            data.picture = res.locals.files.picture.filename;

            data.id = await ItemModel.insertOne(data.name, data.category, data.picture, data.grade, data.price);

            res.setHeader('Location', res.locals.url.path + '/' + data.id);
            
            ResponseManager.send(req, res, 201, ItemView.single(data));

            return true;

        } catch (err) {
            
             if (err instanceof ErrorTypes.DuplicateEntryError) {
                
                ResponseManager.problem(req, res, PROBLEMS.DUPLICATE,
                    "Product with name '" + res.locals.body.name + "' already exists."
                );
                
                return false;

            }

            // Something whent wrong with the database query. 
            // Check the error code to determine what happened.
            
            if (err instanceof ErrorTypes.DatabaseError) {
                
                ResponseManager.problem(req, res, PROBLEMS.SERVICE_UNAVAILABLE,
                    "Service Unavailable"
                );

                return false;

            }

            throw err;
        
        }        

    },

    destroy: async (req, res) => {

        try {

            const id = res.locals.url.params.id;

            const success = await ItemModel.deleteById(id);
            
            if (success) {
                res.statusCode = 204;
                res.removeHeader('Content-Type');
                res.end();
                return true;
            }

            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Ressouce does not exists');
            return false;

        } catch (err) {
            
            // Something whent wrong with the database query. 
            // Check the error code to determine what happened.
            
            if (err instanceof ErrorTypes.DatabaseError) {
                
                res.statusCode = 503;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Service Unavailable');
                return false;

            }

            throw err;
        
        }        
        
    },
};

export default ItemController;