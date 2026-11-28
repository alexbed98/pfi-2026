import { ResponseManager } from '#tools';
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

    }    

};

export default OrderController;