// models/users.js
// Manejo simple de usuarios en memoria (sin base de datos)

let users = []; 
// Estructura de cada usuario: { id, email, password }

let nextId = 1;

function createUser(email, password) {
  const exists = users.find((u) => u.email === email);
  if (exists) {
    throw new Error("El correo ya está registrado.");
  }

  const newUser = {
    id: nextId++,
    email,
    password, // Nota: en un sistema real se debería hashear.
  };

  users.push(newUser);
  return newUser;
}

function findUserByEmail(email) {
  return users.find((u) => u.email === email) || null;
}

function validateUser(email, password) {
  const user = findUserByEmail(email);
  if (!user) return null;
  if (user.password !== password) return null;
  return user;
}

module.exports = {
  createUser,
  findUserByEmail,
  validateUser,
};