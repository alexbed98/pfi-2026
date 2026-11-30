import TestController from '#mvc-controllers/test-controller.js';

export const testRoutes = [

    { pattern: '/test', method: 'GET', handler: TestController.index }
    
];