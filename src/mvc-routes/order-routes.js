import OrderController from '#mvc-controllers/order-controller.js';

export const orderRoutes = [

    { 
        pattern: '/order', 
        method: 'GET', 
        handler: OrderController.index 
    },
    {
        pattern: '/order/:id',
        method: 'GET',
        handler: OrderController.show
    },
    {
        pattern: '/order',
        method: 'POST',
        handler: OrderController.create
    },
    {
        pattern: '/order/:id',
        method: 'DELETE',
        handler: OrderController.destroy
    },
    {
        pattern: '/order/:id',
        method: 'PATCH',
        handler: OrderController.modify
    }
    
];