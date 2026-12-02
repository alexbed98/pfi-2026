const OrderViewV2 = {

    single: (order) => {

        return { 
            
            id : order.id,
            userId: order.user_id,
            status: order.status,
            time: order.time,
            _links: { 
                self: { href : `/v2/order/${order.id}` }
            }
        
        };

    },

    show: (order) => {

        return {

            ...OrderViewV2.single(order),
            items: order.items ?? [],
            _links: {
                self: { href: `/v2/order/${order.id}` },
                collection: { href: `/v2/order` }
            }

        };

    },

    collection: (orders) => {

        return {

            _links : {
                self : { href : '/v2/order' }
            },

            _embedded : {
                order : orders.map(OrderViewV2.single)
            },

            count : Object.keys(orders).length
        };

    }

};

export default OrderViewV2;