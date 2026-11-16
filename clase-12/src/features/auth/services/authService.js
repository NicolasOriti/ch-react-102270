const SIMULATED_DELAY_MS = 3000;
const SESSION_KEY = 'empanadas-admin';

const DEMO_ADMIN = {
  email: 'admin@example.com',
  password: 'admin123',
  name: 'El loco',
  role: 'admin',
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const loginAdmin = async ({ email, password }) => {
  await delay(SIMULATED_DELAY_MS);

  const isValidAdmin =
    email.trim().toLowerCase() === DEMO_ADMIN.email && password === DEMO_ADMIN.password;

  if (!isValidAdmin) {
    throw new Error('Credenciales inválidas');
  }

  const admin = { email: DEMO_ADMIN.email, name: DEMO_ADMIN.name, role: DEMO_ADMIN.role };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(admin));

  return admin;
};

export const getCurrentAdmin = () => {
  const stored = sessionStorage.getItem(SESSION_KEY);
  return stored ? JSON.parse(stored) : null;
};

export const logoutAdmin = () => {
  sessionStorage.removeItem(SESSION_KEY);
};
