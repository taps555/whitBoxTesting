function login(username, password) {
  if (!username || !password) {
    return 'Username atau Password kosong';
  }
  if (username === 'admin' && password === '1234') {
    return 'Login berhasil';
  } else {
    return 'Login gagal';
  }
}
module.exports = login;

