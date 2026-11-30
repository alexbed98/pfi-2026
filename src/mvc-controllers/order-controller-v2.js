import { ResponseManager } from '#tools';
import ErrorTypes from '#utils/error-types.js';
import OrderModel from '#mvc-models/order-model.js';
import OrderViewV2 from '#mvc-views/order-view-v2.js';
import PROBLEMS from '#configurations/problems.js';

const OrderControllerV2 = {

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

            ResponseManager.send(req, res, 200,
                OrderViewV2.collection(orders),
                {
                    'Content-Type': 'application/hal+json'
                }
            );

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
                ResponseManager.send(req, res, 200,
                    OrderViewV2.show(order),
                    {
                        'Content-Type': 'application/hal+json'
                    }
                );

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

};

export default OrderControllerV2;