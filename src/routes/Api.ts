import { Router } from 'express';
import AuthenticateJWT from '../middlewares/AuthenticateJWT';
import CheckPermission from '../middlewares/CheckPermission';
import AuthController from '../controllers/AuthController';
import ModuleController from '../controllers/ModuleController';
import RoleController from '../controllers/RoleController';
import UserController from '../controllers/UserController';
import NewsController from '../controllers/NewsController';
const router = Router();

router.post('/login', AuthController.login);
router.post('/register', AuthController.register);
router.post('/refresh-token', AuthController.refreshToken);

//Module names
router.get(
  '/modules',
  [AuthenticateJWT, CheckPermission('modules:read')],
  ModuleController.index,
);
router.post(
  '/modules',
  [AuthenticateJWT, CheckPermission('modules:create')],
  ModuleController.store,
);
router.delete(
  '/modules/:id',
  [AuthenticateJWT, CheckPermission('modules:delete')],
  ModuleController.delete,
);

//Roles names
router.get(
  '/roles',
  [AuthenticateJWT, CheckPermission('roles:read')],
  RoleController.index,
);
router.get(
  '/roles/:id',
  [AuthenticateJWT, CheckPermission('roles:read')],
  RoleController.show,
);
router.post(
  '/roles',
  [AuthenticateJWT, CheckPermission('roles:create')],
  RoleController.store,
);
router.put(
  '/roles/:id',
  [AuthenticateJWT, CheckPermission('roles:update')],
  RoleController.update,
);
router.delete(
  '/roles/:id',
  [AuthenticateJWT, CheckPermission('roles:delete')],
  RoleController.delete,
);

// user management
router.get(
  '/users',
  [AuthenticateJWT, CheckPermission('users:read')],
  UserController.index,
);
router.get(
  '/users/:id',
  [AuthenticateJWT, CheckPermission('users:read')],
  UserController.show,
);
router.put(
  '/users/:id',
  [AuthenticateJWT, CheckPermission('users:update')],
  UserController.update,
);

router.get('/news', [AuthenticateJWT], NewsController.index);
router.post('/news', [AuthenticateJWT], NewsController.store);
router.get('/news/:id', [AuthenticateJWT], NewsController.show);
router.put('/news/:id', [AuthenticateJWT], NewsController.update);
router.delete('/news/:id', [AuthenticateJWT], NewsController.delete);

export default router;
