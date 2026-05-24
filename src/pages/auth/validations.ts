export const validateLogin = (login: string) => {
  if (!login.trim()) return 'O login é obrigatório';
  return '';
};

export const validatePassword = (password: string) => {
  if (!password) return 'A senha é obrigatória';
  return '';
};

