const OrderView = {

    single: (order) => {

        return { 
            
            id : order.id,
            userId: order.user_id,
            status: order.status,
            time: order.time
        
        };

    }, 

    show: (order) => {

        return {
            ...OrderView.single(order),
            items: order.items ?? []
        };

    },

    collection: (orders) => {

        return orders.map(OrderView.single);

    }

};

export default OrderView;