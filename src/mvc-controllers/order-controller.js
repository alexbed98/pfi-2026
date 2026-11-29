import { ResponseManager } from '#tools';
import ErrorTypes from '#utils/error-types.js';
import OrderModel from '#mvc-models/order-model.js';
import OrderView from '#mvc-views/order-view.js';
import PROBLEMS from '#configurations/problems.js';
import parseBody from '#utils/parse-body.js';

const OrderController = {

    index: async (req, res) => {

        try {
            const allowedColumns = ['time'];
            const allowedOrders = ['asc', 'desc'];
            let sortData = {};

            const query = res.locals.url.query ?? {};

            if (Object.hasOwn(query, 'sort') && allowedColumns.includes(query.sort)) {

                const value = Object.hasOwn(query, 'order') && allowedOrders.includes(query.order) ? query.order : 'asc';
                sortData[query.sort] = value;

            }
            else {
                sortData = { time: 'desc' };
            }

            const orders = await OrderModel.selectAll(sortData);

            ResponseManager.send(req, res, 200, OrderView.collection(orders));

            return true;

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

            await parseBody(req, res);

            const data = res.locals.body;

            data.id = await OrderModel.insertOne(data.user_id, data.items);

            const order = await OrderModel.selectById(data.id);

            ResponseManager.send(req, res, 201, OrderView.single(order));
            return true;

        } catch (err) {

            if (err instanceof ErrorTypes.DuplicateEntryError) {

                res.statusCode = 409;
                res.setHeader('Content-Type', 'text/plain');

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

    destroy: async (req, res) => {

        try {

            const id = res.locals.url.params.id;

            const success = await OrderModel.deleteById(id);

            if (success) {
                res.statusCode = 204;
                res.removeHeader('Content-Type');
                res.end();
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

    modify: async (req, res) => {

        try {

            const id = res.locals.url.params.id;

            await parseBody(req, res);
            const data = res.locals.body;

            // on défini la liste des données acceptées
            const allowedFields = ['status'];
            const allowedStatus = ['pending', 'on hold'];

            // on créé un nouvel objet avec juste les données acceptées
            // on doit nettoyer les données car la requête SQL sera dynamique
            const cleanData = allowedFields.reduce((acc, field) => {
                if (Object.hasOwn(data, field)) {
                    acc[field] = data[field];
                }
                return acc;
            }, {});

            // on s'assure qu'au moins une donnée est dans la liste
            const valid = Object.keys(cleanData).some(key => allowedFields.includes(key))
                && allowedStatus.includes(cleanData.status);

            if (valid) {
                // validation ok

                const success = await OrderModel.modifyById(id, cleanData);

                if (success) {
                    res.statusCode = 204;
                    res.removeHeader('Content-Type');
                    res.end();
                    return true;
                }

                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Ressource does not exists');
                return false;

            } else {
                // 400

                res.statusCode = 400;
                res.setHeader('Content-Type', 'text/plain');
                res.end("Fields are missing or values are invalid.");
                return false;

            }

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

    }

};

export default OrderController;