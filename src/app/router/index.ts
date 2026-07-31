import { Router } from 'express';
import { AuthRoutes } from '../modules/auth/auth.route';

interface IModuleRoutes {
  path: string;
  router: Router;
}

const router = Router();

const moduleRoutes: IModuleRoutes[] = [
  {
    path: '/auth',
    router: AuthRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.router));

export default router;
