export const saveUserSession = (user) => {
  localStorage.setItem('token', user.token);
  localStorage.setItem('username', user.username);
  localStorage.setItem('userId', user._id);
  localStorage.setItem('usertype', user.usertype);
};

export const clearUserSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  localStorage.removeItem('userId');
  localStorage.removeItem('usertype');
};