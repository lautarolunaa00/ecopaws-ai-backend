// Roles centralizados y congelados para evitar strings hardcodeados
// y facilitar la incorporación de nuevos roles en el futuro.
export const ROLES = Object.freeze({
  USUARIO: "usuario",
  ADMIN: "admin",
});

export const ROLES_LISTA = Object.freeze(Object.values(ROLES));
