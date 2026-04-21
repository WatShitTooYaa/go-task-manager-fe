export const login = async (email: string, password: string) => {
  if (email && password) {
    const fakeToken = "token-123";
    localStorage.setItem("token", fakeToken);
    return true;
  }
  return false;
};

export const register = async (email: string, password: string) => {
  return login(email, password);
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const getToken = () => {
  return localStorage.getItem("token");
};