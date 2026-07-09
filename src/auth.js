function login(username) {
  return `${username} logged in successfully`;
}

function logout(username) {
  return `${username} logged out successfully`;
}

function getCurrentUser() {
  return {
    id: 1,
    username: "jack",
    role: "admin"
  };
}

module.exports = { login, logout, getCurrentUser };