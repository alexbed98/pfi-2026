const authorizeUser = async (req, res) => {

    // console.log('path:', req.url, 'route:', res.locals.route);

    if (Object.hasOwn(res.locals.route, 'authentication') && !res.locals.route.authentication) return true;
      
    if (!res.locals.user) {

        res.statusCode = 401;
        res.setHeader('Content-Type', 'text/plain'); 
        res.end('The client must authenticate.');
        return false;

    }
    
    return true;

};

export default authorizeUser;