import { ResponseManager } from '#tools';
import TestModel from '#mvc-models/test-model.js';
import TestView from '#mvc-views/test-view.js';
import PROBLEMS from '#configurations/problems.js';

const TestController = {

    index: async (req, res) => {

        try {

            const item = await TestModel.selectAll();

            ResponseManager.send(req, res, 200, TestView.collection(item));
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

            const product = await TestModel.selectById(id);
            
            if (product) {
                ResponseManager.send(req, res, 200, TestView.single(product));
                return true;
            }

            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Ressouce does not exists');
            return false;

        } catch (err) {

            throw err;
            
        }        
        
    },

};

export default TestController;