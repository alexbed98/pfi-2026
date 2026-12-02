import OrderControllerV2 from '#mvc-controllers/order-controller-v2.js';
import { ROLES } from '#configs';

export const orderRoutesV2 = [

    { 
        pattern: '/v2/order', 
        method: 'GET', 
        handler: OrderControllerV2.index,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    },
    {
        pattern: '/v2/order/:id',
        method: 'GET',
        handler: OrderControllerV2.show,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    }
    
];