import pool from '#services/db.js';
import { handleDBError } from '#tools';

const OrderModel = {

    selectAll: async () => {

        try {

            const query = `SELECT * from \`order\``;

            const rows = await pool.query(query);
            
            return rows;

        } catch(err) {

            handleDBError(err);

        }  
    },

};

export default OrderModel;