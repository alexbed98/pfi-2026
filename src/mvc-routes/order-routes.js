import OrderController from '#mvc-controllers/order-controller.js';
import { ROLES } from '#configs';

export const orderRoutes = [

    { 
        pattern: '/order', 
        method: 'GET', 
        handler: OrderController.index,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    },
    {
        pattern: '/order/:id',
        method: 'GET',
        handler: OrderController.show,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    },
    {
        pattern: '/order',
        method: 'POST',
        handler: OrderController.create,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    },
    {
        pattern: '/order/:id',
        method: 'DELETE',
        handler: OrderController.destroy,
        allow: [ROLES.ADMIN]
    },
    {
        pattern: '/order/:id',
        method: 'PATCH',
        handler: OrderController.modify,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    }
    
];