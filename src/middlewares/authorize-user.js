import ResponseManager from '#utils/response-magager.js';
import { PROBLEMS } from '#configs';

const authorizeUser = async (req, res) => {

    // console.log('path:', req.url, 'route:', res.locals.route);

    if (Object.hasOwn(res.locals.route, 'authentication') && !res.locals.route.authentication) return true;
      
    if (!res.locals.user) {

        res.statusCode = 401;
        res.setHeader('Content-Type', 'text/plain'); 
        res.end('The client must authenticate.');
        return false;

    }

    const role = res.locals.user.role;
    const allow = res.locals.route.allow; 

    if ( !allow.includes(role) ) {

        ResponseManager.problem(req, res, PROBLEMS.FORBIDDEN, 
            `The client does not have access rights for route ${res.locals.url.path} with method ${req.method}.`
        );

        return false;

    }
    
    return true;

};

export default authorizeUser;