import { ResponseManager } from '#utils/response-manager.js';
import ApiView from '#mvc-views/api-view.js';

const ApiController = {

    index: async (req, res) => {

        try {

            // Par simplicité, on va déclarer les données manuellement dans un objet
            const collections = {
                
                self : {
                    href : '/'
                },

                order : {
                    href : '/order',
                    title: 'Manage orders'
                },

                item : {
                    href : '/item',
                    title: 'Manage items'
                }

            };

            ResponseManager.send(req, res, 200, 
                ApiView.collection(collections),
                {
                    'Content-Type' : 'application/hal+json'
                }
            );

            return true;

        } catch (err) {
            
            throw err;
        
        }        

    }    

};

export default ApiController;