export const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'O e-mail é obrigatório';
  if (!emailRegex.test(email)) return 'Digite um e-mail válido';
  return '';
};

export const validatePassword = (password: string) => {
  if (!password) return 'A senha é obrigatória';
  if (password.length < 6) return 'A senha deve ter no mínimo 6 caracteres';
  return '';
};
