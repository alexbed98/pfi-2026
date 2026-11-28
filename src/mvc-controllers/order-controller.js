import { ResponseManager } from '#tools';
import ErrorTypes from '#utils/error-types.js';
import OrderModel from '#mvc-models/order-model.js';
import OrderView from '#mvc-views/order-view.js';
import PROBLEMS from '#configurations/problems.js';

const OrderController = {

    index: async (req, res) => {

        try {

            const order = await OrderModel.selectAll();

            ResponseManager.send(req, res, 200, OrderView.collection(order));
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

            const order = await OrderModel.selectById(id);

            if (order) {
                ResponseManager.send(req, res, 200, OrderView.single(order));
                return true;
            }

            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Ressource does not exists');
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

        try {

            const data = res.locals.body;

            data.id = await OrderModel.insertOne(data.user_id, data.status);

            ResponseManager.send(req, res, 201, ProductView.single(data));
            return true;

        } catch (err) {

            if (err instanceof ErrorTypes.DuplicateEntryError) {

                res.statusCode = 409;
                res.setHeader('Content-Type', 'text/plain');

                /* 
                Si on veut accéder à data dans le catch, on doit le définir avant le try.

                Avec l'appostrophe de type "backtick" (Template Literal ou Template String)
                --> res.end(`Product with name '${data.name}' already exists.`);

                Avec l'ancienne méthode par concaténation de chaînes
                --> res.end("Product with name '" + data.name + "' already exists.");
                */

                // Sinon on peut accéder directement à res.locals pour récupérer le nom
                res.end("Product with name '" + res.locals.body.name + "' already exists.");
                return false;

            }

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

export default OrderController;