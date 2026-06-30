export const apiRoutes = {
  auth: {
    signup: "/auth/signup",
    login: "/auth/login",
    logout: "/auth/logout",
    refresh: "/auth/refresh",
    profile: "/auth/profile",
  },
  users: "/users",
  products: {
    list: "/products",
    getFirst: "/products/first",
    getLastByCategory: "/products/by-category",
    getByCategoryId: "/products/by-category-id",
    getById: (id) => `/products/${id}`,
    create: "/products",
    update: (id) => `/products/${id}`,
    delete: (id) => `/products/${id}`,
  },
  cart: {
    details: "/cart",
    addProduct: "/cart",
    updateAmount: "/cart",
    remove: "/cart",
  },
  favorites: {
    list: "/favorites",
    add: "/favorites",
    remove: "/favorites",
  },
};
