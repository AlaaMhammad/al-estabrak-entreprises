import { createBrowserRouter } from 'react-router';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogPost } from './components/BlogPost';
import AppMain from './AppMain';

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/blog',
    element: <Blog />,
  },
  {
    path: '/blog/:id',
    element: <BlogPost />,
  },
  {
    path: '/app',
    element: <AppMain />,
  },
  {
    path: '*',
    element: <LandingPage />,
  },
]);
