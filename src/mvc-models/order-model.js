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
            const params = {
                id
            };

            const [row] = await pool.query("SELECT * FROM \`order\` WHERE id = :id", params);
            return row;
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