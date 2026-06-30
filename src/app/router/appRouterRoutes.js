import {
  frontMainRoutes,
  frontSecondRoutes,
  frontAdminRoutes,
} from "@/shared/config/routes/frontRoutes";

const pagesList = Object.keys(frontMainRoutes.pages);
const secondPagesList = Object.keys(frontSecondRoutes.pages);
const adminPagesList = Object.keys(frontAdminRoutes.pages);

export const appRouterMainRoutes = pagesList.map((page) => ({
  ...frontMainRoutes.pages[page],
  lazy: async () => {
    const module = await import(`../../pages/${page}.jsx`);
    return { Component: module.default };
  },
}));

export const appRouterSecondRoutes = secondPagesList.map((page) => ({
  ...frontSecondRoutes.pages[page],
  lazy: async () => {
    const module = await import(`../../pages/${page}.jsx`);
    return { Component: module.default };
  },
}));

export const appRouterAdminRoutes = adminPagesList.map((page) => ({
  ...frontAdminRoutes.pages[page],
  lazy: async () => {
    const module = await import(`../../pages/admin/${page}.jsx`);
    return { Component: module.default };
  },
}));
