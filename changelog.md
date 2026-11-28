Journal des changements dans le projet:

Louis-James Leroux: 27/11/2026
1 - Ajout des méthodes selectById, insertOne, deleteOne, updateById et modifyById dans le fichier test-model.js
Louis-James Leroux: 28/11/2026
2 - Une copie a été fait du fichier .env.example pour créer le fichier .env avec les infos nécessaires pour se connecter à la bd.

3 - Modification dans le fichier test-route.js - La route /item est maintenant fonctionnel pour HTTPie

4 - Modification dans le fichier test-view.js  - Modification de la méthode single pour qu'elle affiche toutes les colonnes de nos items dans notre bd (et non juste le id)

5 - Modification dans le fichier test-controller.js - Ajout de la méthode show pour récupérer un item individuellement avec son id dans le url
5.1  - Ajout de la route /item/:id pour que le show fonctionne dans le fichier test-routes.js

6 - 

