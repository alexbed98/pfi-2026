import pool from '#services/db.js';
import { handleDBError } from '#utils';

const OrderModel = {

    selectAll: async (sortData) => {

        try {

            let orderBy = '';
            const sort = [];

            for (const [key, value] of Object.entries(sortData)) {
                sort.push(key + ' ' + value.toUpperCase());
            }

            if(Object.entries(sort).length > 0) {
                orderBy = ' ORDER BY ' + sort.join(', ');
            }

            const query = `SELECT * from \`order\`` + orderBy;

            const rows = await pool.query(query);
            
            return rows;

        } catch(err) {

            handleDBError(err);

        }  
    },

    selectById: async (id) => {
        try {
            const orderId = Number(id);

            const [order] = await pool.query("SELECT * FROM \`order\` WHERE id = ?", [orderId]);
            
            if (!order) { return null };

            const orderItems = `
                SELECT
                    oi.id AS order_item_id,
                    oi.item_id,
                    i.name,
                    i.category,
                    i.grade,
                    oi.quantity,
                    oi.unit_price,
                    (oi.quantity * oi.unit_price) AS total_price
                FROM order_item oi
                LEFT JOIN item i ON oi.item_id = i.id
                WHERE oi.order_id = ?
            `;

            const itemList = await pool.query(orderItems, [orderId]);

            order.items = itemList;

            return order;
        }
        catch (err) {
            handleDBError(err);
        }
    },

    insertOne: async (userId, items) => {

        try {

            const orderResult = await pool.query("INSERT INTO \`order\` (user_id) values (?)", [userId]);

            const orderId = Number(orderResult.insertId);

            if (Array.isArray(items)) {
                for (const item of items) {
                    await pool.query(
                        `INSERT INTO order_item (order_id, item_id, quantity, unit_price)
                         SELECT ?, ?, ?, price FROM item WHERE id = ?`,
                        [orderId, item.item_id, item.quantity, item.item_id]
                    );
                }
            }
            else {
                console.log('item is not an array!');
            }

            return orderId;

        } catch(err) {

            handleDBError(err);

        }  

    },

    deleteById: async (id) => {
        
        try{
            
            const orderId = Number(id);

           await pool.query("DELETE FROM order_item WHERE id = ?", [orderId]);

            const result = await pool.query("DELETE FROM \`order\` WHERE id = ?", [orderId]);

            return result.affectedRows > 0;

        } catch(err) {

            handleDBError(err);
            
        }  
    },

    modifyById: async (id, data) => {

        const params = {
            id,
            ...data
        };

        try {

            const fields = Object.entries(data)
            .map(([key]) => `${key} = :${key}`)
            .join(', ');

            const query = "UPDATE \`order\` set " + fields  + " where id = :id";
            
            const result = await pool.query(query, params);
            return result.affectedRows > 0;        

        } catch(err) {

            handleDBError(err);

        }  

    },

};

export default OrderModel;