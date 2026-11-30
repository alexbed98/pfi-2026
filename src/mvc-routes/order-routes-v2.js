import OrderControllerV2 from '#mvc-controllers/order-controller-v2.js';

export const orderRoutesV2 = [

    { 
        pattern: '/v2/order', 
        method: 'GET', 
        handler: OrderControllerV2.index 
    },
    {
        pattern: '/v2/order/:id',
        method: 'GET',
        handler: OrderControllerV2.show
    }
    
];