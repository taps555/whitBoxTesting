const login = require("../src/login");

test("Username kosong", () => {
  expect(login("", "1234")).toBe("Username atau Password kosong");
});

test("Password kosong", () => {
  expect(login("admin", "")).toBe("Username atau Password kosong");
});

test("Login sukses", () => {
  expect(login("admin", "1234")).toBe("Login berhasil");
});

test("Login gagal", () => {
  expect(login("user", "wrong")).toBe("Login gagal");
});
