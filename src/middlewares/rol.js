// TODO: permitir el paso solo a los roles indicados (req.usuario.rol)
export const autorizarRoles = (...roles) => {
  return (req, res, next) => next();
};
