import { Router } from 'express';
import { AuthControllers } from './auth.controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { createUserSchema, loginSchema } from './auth.schema';

const router = Router();

// register==>
router.post(
  '/register',
  validateRequest(createUserSchema),
  AuthControllers.register
);

// login==>
router.post('/login', validateRequest(loginSchema), AuthControllers.login);

export const AuthRoutes = router;
