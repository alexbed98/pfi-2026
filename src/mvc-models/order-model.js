import pool from '#services/db.js';
import { handleDBError } from '#tools';

const OrderModel = {

    selectAll: async (sortData) => {

        try {

            sortData = {
                time: 'desc',
            }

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
                    i.material,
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

    insertOne: async (user_id, status) => {

        try {

            const params = {
                user_id,
                status
            };

            const result = await pool.query("insert into order (user_id, status) values (:user_id, :status)", params);
            return Number(result.insertId);

        } catch(err) {

            handleDBError(err);

        }  

    },

};

export default OrderModel;