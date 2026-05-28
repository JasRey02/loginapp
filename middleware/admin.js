function admin(req, res, next) {
  if (req.user && req.user.role === 'admin') {
    next();
  }else {         
    res.status(403).json({ msg: 'Acceso denegado: solo administradores pueden acceder a esta ruta' });
  }
}

module.exports = admin;