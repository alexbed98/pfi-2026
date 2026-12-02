Journal des changements dans le projet:

Louis-James Leroux: 27/11/2026
1 - Ajout des méthodes selectById, insertOne, deleteOne, updateById et modifyById dans le fichier test-model.js

Louis-James Leroux: 28/11/2026
2 - Une copie a été fait du fichier .env.example pour créer le fichier .env avec les infos nécessaires pour se connecter à la bd.

3 - Modification dans le fichier test-route.js - La route /item est maintenant fonctionnel pour HTTPie

4 - Modification dans le fichier test-view.js  - Modification de la méthode single pour qu'elle affiche toutes les colonnes de nos items dans notre bd (et non juste le id)

5 - Modification dans le fichier test-controller.js - Ajout de la méthode show pour récupérer un item individuellement avec son id dans le url
5.1  - Ajout de la route /item/:id pour que le show fonctionne dans le fichier test-routes.js

6 - Ajout de parse-multipart.js et de file-manager.js dans le folder tools pour que le create fonctionne (et aussi pour le téléversement de fichier si on décide de le faire...)
6.1 Pour que le multipart fonctionne, il faut installer la bibliothèque pour le busboy: npm install busboy
6.2 Même chose pour file-type: npm install file-type
6.3 Ajout du fichier constant.js dans le folder configuration pour ajouter les constantes manquantes pour faire fonctionner le create dans test-controller
6.4 Ajout du fichier folders.js dans configuration pour ajouter la variable FOLDERS pour tenter de faire marcher create...
6.5 Ajout du fichier validator.js dans tools pour que la partie de validation dans le create fonctionne...
6.6 Ajout du folder tmp à la racine du projet.
6.7 Dans l'étape 2 du create, modification de INTEGER pour FLOAT pour price, car nos prix sont en float. (Sinon le create crash)

7 - Ajout de la méthode destroy dans test-controller. Ajout de la route dans test-route pour l'action DELETE


Louis-James Leroux: 30/11/2026
8 - Ajout de la possibilité de trier les items par prix dans test-controller.js (index) et dans test-model (selectAll)

Louis-James Leroux: 1/12/2026
9 - Ajout de la possibilité de filtrer les items dans test-controller.js (index) et dans test-model (selectAll)
9.1 - Présentement, le filtre fonctionne pour les catégories existantes dans la bd. Toutefois, pour les catégories qui n'existent pas, tous les éléments sont affichées (comme un SelectAll normal) - À valider avec le prof pour savoir si c'est ok???

10 - Ajout des rôles aux routes dans test-routes.js
10.1 - Ajout de JWT_CONFIG dans le fichier env.js dans le folder configurations.
10.2 - Ajoute des fichiers en lien au jwt:
    1. auth-controller.js dans folder controllers
    2. validate-jwt-cookie.js dans folder middlewares
    3. auth-routes.js dans folder routes
    4. _generate-jwt-secret.js dans folder tools
    5. authentication-manager.js dans folder tools
10.3 Ajout de parse-body.js dans tools pour faire fonctionner authentification-manager
10.4 Ajout de user-model.js dans models
10.5 doit installer le package bcrypt: npm install bcrypt
10.6 doit installer le package jsonwebtoken: npm install jsonwebtoken
10.7 - Ajout de auth-route dans match-routes
10.8 - Ajout des variables jwt_secret et jwt_refresh_secret dans le fichier .env (et non env.js)
10.9 - Pépin lors du testing du pour l'authentification. Problème réglé en modifiant le const headers pour calculer la taille du body seulement lorsque ce n'est pas une requête 204 (no content)

Louis-James Leroux: 2/12/2026
10.10 - Ajout du middleware authorizeUser dans folder middlewares et ajout de ce middleware dans index.js à la racine dans le pipeline.
10.11 - Test du token avec Cookie dans headers dans HTTPIE - fonctionnelle.

