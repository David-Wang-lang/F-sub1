function login(username) {
  return `${username} logged in successfully`;
}

function logout(username) {
  return `${username} logged out successfully`;
}

module.exports = { login, logout };