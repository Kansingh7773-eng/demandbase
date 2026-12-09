import {Router} from 'express'; import {protect,allow} from '../middleware/auth.js'; import {register,login,me,changePassword} from '../controllers/auth.js';
import {crud,users,updateRole,addActivity,activities,notifications,readNotification,dashboard} from '../controllers/data.js';
const r=Router();r.post('/auth/register',register);r.post('/auth/login',login);r.get('/auth/me',protect,me);r.patch('/auth/password',protect,changePassword);
r.get('/users',protect,allow('Admin'),users);r.patch('/users/:id/role',protect,allow('Admin'),updateRole);
for(const n of ['companies','contacts','leads','campaigns','tasks']){const c=crud(n);r.get('/'+n,protect,c.list);r.post('/'+n,protect,c.create);r.patch('/'+n+'/:id',protect,c.update);r.delete('/'+n+'/:id',protect,allow('Admin','Sales Manager','Marketing Manager'),c.remove);}
r.post('/activities',protect,addActivity);r.get('/activities',protect,activities);r.get('/notifications',protect,notifications);r.patch('/notifications/:id/read',protect,readNotification);r.get('/analytics/dashboard',protect,dashboard);export default r;
