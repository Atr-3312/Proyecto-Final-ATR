export const ROLES_USUARIO = ["Administrador", "Técnico"];
export const ESTADOS_USUARIO = ["Activo", "Inactivo"];

const initialUsers = [
  {
    id: 1,
    name: "Miguel Rodríguez",
    email: "miguel.r@artefrio.com",
    role: "Técnico",
    status: "Activo",
  },
  {
    id: 2,
    name: "Elena Vega",
    email: "elena.v@artefrio.com",
    role: "Técnico",
    status: "Activo",
  },
  {
    id: 3,
    name: "Carlos Gómez",
    email: "carlos.g@artefrio.com",
    role: "Técnico",
    status: "Inactivo",
  },
  {
    id: 4,
    name: "Laura Martínez",
    email: "laura.m@artefrio.com",
    role: "Administrador",
    status: "Activo",
  },
];

export function getInitialUsers() {
  return initialUsers.map((user) => ({ ...user }));
}

export function getUserInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function getNextUserId(users) {
  const highestId = users.reduce(
    (currentHighestId, user) => Math.max(currentHighestId, Number(user.id) || 0),
    0,
  );

  return highestId + 1;
}
