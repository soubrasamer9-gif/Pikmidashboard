export const resolveUserRole = (roles = []) => {
  if (roles.includes("SuperAdmin")) return "superAdmin";
  if (roles.includes("Admin")) return "admin";
  return "user";
};
