import httpStatus from 'http-status-codes';
import { ApiError } from '../exceptions/errors.exception.js';
import { verifyToken } from '../helpers/jwt.helper.js';
import { Unauthenticated } from '../exceptions/catch.execption.js';
import prisma from '../config/prisma.db.js';

export default function auth(roles = []) {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(
          new ApiError(
            httpStatus.StatusCodes.UNAUTHORIZED,
            'NO_AUTHORIZATION',
            'Please Authenticate'
          )
        );
      }

      const token = authHeader.split(' ')[1];
      if (!token) {
        return next(
          new ApiError(
            httpStatus.StatusCodes.UNAUTHORIZED,
            'NO_AUTHORIZATION',
            'Please Authenticate'
          )
        );
      }

      let decoded;
      try {
        decoded = verifyToken(token);
      } catch (e) {
        return next(new Unauthenticated('Invalid or expired token'));
      }

      const user = await prisma.user.findFirst({
        where: { id: decoded.userId },
      });

      if (!user) {
        return next(
          new ApiError(
            httpStatus.StatusCodes.UNAUTHORIZED,
            'NO_DATA',
            'Please Authenticate'
          )
        );
      }


      const admin = roles.indexOf('ADMIN');
      const kasir = roles.indexOf('USER');

      if (admin !== -1) {
        roles[admin] = 3;
      }

      if (kasir !== -1) {
        roles[kasir] = 2;
      }

      // Jika roles diberikan, periksa apakah role user cocok
      if (roles.length > 0 && !roles.includes(user.roleId)) {
        return next(
          new ApiError(
            httpStatus.StatusCodes.FORBIDDEN,
            'NO_ACCESS',
            'Unauthorized'
          )
        );
      }

      req.user = user;
      next();
    } catch (e) {
      console.log('ini error auth middleware', e);

      if (e.message === 'jwt expired') {
        return next(
          new ApiError(
            httpStatus.StatusCodes.UNAUTHORIZED,
            'NO_ACCESS',
            'Expired Login Session'
          )
        );
      }

      return next(e);
    }
  };
}
