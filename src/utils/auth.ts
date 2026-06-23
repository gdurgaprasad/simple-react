export const authUtil = {
    // Check if the login flag is present in localStorage
    isAuthenticated: (): boolean => {
        return localStorage.getItem('isLoggedIn') === 'true';
    },

    // Log the user in
    login: () => {
        localStorage.setItem('isLoggedIn', 'true');
    },

    // Log the user out
    logout : () => {
        localStorage.removeItem('isLoggedIn');
    }
};