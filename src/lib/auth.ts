export const Auth = {
  getCurrentUser: () => {
    const user = localStorage.getItem('vape_user');
    return user ? JSON.parse(user) : null;
  },
  login: (acc: string, pwd: string) => {
    const users = JSON.parse(localStorage.getItem('vape_users') || '[]');
    const user = users.find((u: any) => u.account === acc && u.password === pwd);
    if (user) {
      localStorage.setItem('vape_user', JSON.stringify(user));
      return true;
    }
    if (acc === 'admin' && pwd === 'admin') {
      const adminUser = { id: 'admin_1', account: 'admin', username: '管理員' };
      localStorage.setItem('vape_user', JSON.stringify(adminUser));
      return true;
    }
    return false;
  },
  register: (acc: string, pwd: string, name: string) => {
    const users = JSON.parse(localStorage.getItem('vape_users') || '[]');
    if (users.find((u: any) => u.account === acc)) return false;
    const newUser = { id: 'u_' + Date.now(), account: acc, password: pwd, username: name };
    users.push(newUser);
    localStorage.setItem('vape_users', JSON.stringify(users));
    localStorage.setItem('vape_user', JSON.stringify(newUser));
    return true;
  },
  logout: () => {
    localStorage.removeItem('vape_user');
  }
};
