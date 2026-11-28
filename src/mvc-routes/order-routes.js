import OrderController from '#mvc-controllers/order-controller.js';

export const orderRoutes = [

    { 
        pattern: '/order', 
        method: 'GET', 
        handler: OrderController.index }
    
];