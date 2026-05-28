const jwt = require('jsonwebtoken');

function auth(req, res, next) {
    const token = req.header('Authorization'); // Obtener el token del encabezado de la solicitud (puede variar según cómo se envíe el token)
    if (!token) return res.status(401).json({ msg: 'No se proporcionó token, autorización denegada' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verificar y decodificar el token
        console.log(decoded);
        req.user = decoded; // guardamos los datos del usuario en la request para que estén disponibles en los siguientes middlewares o rutas
        next(); //continuar a la ruta
       } catch (err) {
        res.status(400).json({ msg: 'Token no válido' });
    }
}

module.exports = auth;