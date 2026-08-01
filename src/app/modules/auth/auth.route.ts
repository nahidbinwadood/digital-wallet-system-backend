import { Router } from 'express';
import { AuthControllers } from './auth.controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { createUserSchema } from './auth.schema';

const router = Router();

// register==>
router.post(
  '/register',
  validateRequest(createUserSchema),
  AuthControllers.register
);

export const AuthRoutes = router;
