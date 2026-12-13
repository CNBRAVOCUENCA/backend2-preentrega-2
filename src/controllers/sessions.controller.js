import { registerUser } from '../services/sessions.service.js';

export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body ?? {});
    res.status(201).json({ status: 'success', message: 'Usuario registrado', payload: user });
  } catch (error) {
    next(error);
  }
};
