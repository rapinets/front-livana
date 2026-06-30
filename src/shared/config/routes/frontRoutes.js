import { roles } from "../roles";

export const frontMainRoutes = {
  pages: {
    // НазваСторінки: {
    //   path: 'шлях_у_роутері',
    //   navigationPath: 'шлях_для_програмної_навігації',
    //   meta: {
    //     title: 'заголовок_сторінки',
    //     isInMenu: чи треба у головному мені відповідний пункт,
    //     requireAuth: чи потребує авторизації,
    //     roles: [перелік ролей користувачів, які мають доступ],
    //   },
    // },
    HomePage: {
      path: "",
      navigationPath: "/",
      meta: {
        title: "Home",
        isInMenu: true,
        requireAuth: false,
      },
    },
    ProductsPage: {
      path: "products",
      navigationPath: "/products",
      meta: {
        title: "Products",
        isInMenu: true,
        requireAuth: false,
      },
    },
    AboutPage: {
      path: "about",
      navigationPath: "/about",
      meta: {
        title: "About Us",
        isInMenu: true,
        requireAuth: false,
      },
    },
    ProductPage: {
      path: "products/:id",
      navigationPath: (id) => `/products/${id}`,
      meta: {
        title: "Product page",
        isInMenu: false,
        requireAuth: false,
      },
    },
    CartPage: {
      path: "cart",
      navigationPath: "/cart",
      meta: {
        title: "Cart page",
        isInMenu: false,
        requireAuth: true,
      },
    },
    ProfilePage: {
      path: "profile",
      navigationPath: "/profile",
      meta: {
        title: "Profile page",
        isInMenu: false,
        requireAuth: true,
      },
    },
  },
};

export const frontSecondRoutes = {
  pages: {
    LoginPage: {
      path: "login",
      navigationPath: "/login",
      meta: {
        title: "Login page",
        isInMenu: false,
        requireAuth: false,
      },
    },
    SignupPage: {
      path: "signup",
      navigationPath: "/signup",
      meta: {
        title: "Signup page",
        isInMenu: false,
        requireAuth: false,
      },
    },
  },
};

export const frontAdminRoutes = {
  pages: {
    AdminPage: {
      path: "admin",
      navigationPath: "/admin",
      meta: {
        title: "Admin",
        isInMenu: false,
        requireAuth: true,
        roles: [roles.admin],
      },
    },
    ProductCreatePage: {
      path: "admin/create",
      navigationPath: "/admin/create",
      meta: {
        title: "Products Form",
        isInMenu: false,
        requireAuth: true,
        roles: [roles.admin],
      },
    },
    ProductEditPage: {
      path: "admin/:id/edit",
      navigationPath: (id) => `/admin/${id}/edit`,
      meta: {
        title: "Edit Product",
        isInMenu: false,
        requireAuth: true,
        roles: [roles.admin],
      },
    },
    UsersPage: {
      path: "users",
      navigationPath: "/users",
      meta: {
        title: "Users page",
        isInMenu: true,
        requireAuth: true,
        roles: [roles.admin],
      },
    },
  },
};

export function getPagesObjectList() {
  const pagesList = Object.keys(frontMainRoutes.pages);
  return pagesList.map((page) => frontMainRoutes.pages[page]);
}

export function getSecondPagesObjectList() {
  const pagesList = Object.keys(frontSecondRoutes.pages);
  return pagesList.map((page) => frontSecondRoutes.pages[page]);
}

export function getAdminPagesObjectList() {
  const pagesList = Object.keys(frontAdminRoutes.pages);
  return pagesList.map((page) => frontAdminRoutes.pages[page]);
}
