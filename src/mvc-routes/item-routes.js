import ItemController from '#mvc-controllers/item-controller.js';
import { ROLES } from '#configurations/constant.js';

export const itemRoutes = [

    {
        pattern: '/item',
        method: 'GET',
        handler: ItemController.index,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    },

    {
        pattern: '/item/:id',
        method: 'GET',
        handler: ItemController.show,
        allow: [ROLES.ADMIN, ROLES.CLIENT]
    },

    {
        pattern: '/item',
        method: 'POST',
        handler: ItemController.create,
        allow: [ROLES.ADMIN]
    },

    {
        pattern: '/item/:id',
        method: 'DELETE',
        handler: ItemController.destroy,
        allow: [ROLES.ADMIN]
    }

];