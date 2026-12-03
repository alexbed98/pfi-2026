import pool from '#services/db.js';
import { handleDBError } from '#utils';

const ItemModel = {

    selectAll: async (filterData, sortData) => {

        try {

            let orderBy = '';
            const sort = [];

            let where = '';
            const filter = [];

            for (const [key, value] of Object.entries(sortData)) {
                sort.push(key + ' ' + value.toUpperCase());
            }

            if(Object.entries(sort).length > 0) {
                orderBy = ' ORDER BY ' + sort.join(', ');
            }

            for (const [key, value] of Object.entries(filterData)) {
                filter.push(key + ' = :' + key);
            }

            if (filter.length > 0) {
                where = ' WHERE ' + filter.join(' AND ');
            }

            const query = `SELECT * from item` + where + orderBy;

            const rows = await pool.query(query, filterData);
            
            return rows;

        } catch(err) {

            handleDBError(err);

        }  
    },

    selectById: async (id) => {
        
        try{
            
            const params = {
                id
            };

            // const [row] = va extraire la première ligne avec les données
            const [row] = await pool.query("SELECT id, name, category, picture, grade, price FROM item WHERE id = :id", params);
            return row; // MariaDB retourne un tableau de résultats

        } catch(err) {

            handleDBError(err);
            
        }  
    },

    insertOne: async (name, category, picture, grade, price) => {

        try {

            const params = {
                name,
                category,
                picture,
                grade,
                price
            };

            const result = await pool.query("insert into item (name, category, picture, grade, price) values (:name, :category, :picture, :grade, :price)", params);
            return Number(result.insertId);        

        } catch(err) {

            handleDBError(err);

        }  

    },

    deleteById: async (id) => {
        
        try{
            
            const params = {
                id
            };

            // const [row] = va extraire la première ligne avec les données
            const result = await pool.query("DELETE FROM item WHERE id = :id", params);
            return result.affectedRows > 0; // MariaDB retourne un tableau de résultats

        } catch(err) {

            handleDBError(err);
            
        }  
    }, 

    updateById: async (id, name, category, picture, grade, price) => {

        try {

            const params = {
                id,
                name,
                category,
                picture,
                grade,
                price                
            };

            const result = await pool.query("update item set name = :name, category = :category, picture = :picture, grade = :grade, price = :price where id = :id", params);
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

            const query = "update item set " + fields  + " where id = :id";
            
            const result = await pool.query(query, params);
            return result.affectedRows > 0;        

        } catch(err) {

            handleDBError(err);

        }  

    },

};

export default ItemModel;