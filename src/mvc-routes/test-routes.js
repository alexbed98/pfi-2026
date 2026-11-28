import TestController from '#mvc-controllers/test-controller.js';

export const testRoutes = [

    { pattern: '/item', method: 'GET', handler: TestController.index },
    {pattern: '/item/:id', method: 'GET', handler: TestController.show},
    
];