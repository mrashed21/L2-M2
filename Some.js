const currentUser = ["user", "edditor", "admin"];
const adminRole = ["admin", "manager"];

const canAccess = currentUser.some((role) => adminRole.includes(role));
console.log(canAccess);
