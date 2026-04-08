import BaseService from '../../base/service.base.js';
import { Forbidden } from '../../exceptions/catch.execption.js';
import { compare, hash } from '../../helpers/bcrypt.helper.js';
import { generateAccessToken, generateRefreshToken } from '../../helpers/jwt.helper.js';
import prisma from '../../config/prisma.db.js';
import jwt from 'jsonwebtoken';
import { sendEmail } from '../../utils/sendEmail.js';
import bcrypt from 'bcrypt';

 const JWT_SECRET = process.env.JWT_SECRET || "secret_reset_password";
class AuthenticationService extends BaseService {
  constructor() {
    super(prisma);
  }

  forgetPassword = async (email) => {
    const user = await this.db.user.findUnique({ where: email });

    if (!user) return null;

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '5m',
    });

    const resetLink = `http://localhost:3000/reset-password?token=${token}`;
    await sendEmail(
      user.email,
      'Reset Password',
      `Klik link ini untuk reset password: ${resetLink}`
    );

    return true;
  };

  resetPassword = async (token, newPassword) => {
    const decoded = jwt.verify(token, JWT_SECRET);

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await this.db.user.update({
      where: { id: decoded.userId },
      data: { password: hashedPassword },
    });

    return true;
  };

  login = async (payload) => {
    const user = await this.db.user.findUnique({
      where: { email: payload.email },
    });
    if (!user) throw new NotFound('Akun tidak ditemukan');

    const pwValid = await compare(payload.password, user.password);
    if (!pwValid) throw new BadRequest('Password tidak cocok');

    const access_token = await generateAccessToken(user);
    const refresh_token = await generateRefreshToken(user);
    return {
      user: this.exclude(user, ['password', 'apiToken', 'isVerified']),
      token: { access_token, refresh_token },
    };
  };

  createCashier = async (payload) => {
    // Check if email already exists
    const verifyEmail = await this.db.user.findUnique({
      where: { email: payload.email },
    });
    if (verifyEmail) throw new Forbidden('Email sudah digunakan');

    // Check if phone number already exists
    const verifyPhone = await this.db.user.findUnique({
      where: { noWa: payload.noWa },
    });
    if (verifyPhone) throw new Forbidden('Nomor WA sudah digunakan');

    // Hash the password
    const hashedPassword = await hash(payload.password);

    // Create the cashier user with roleId 3
    const data = await this.db.user.create({
      data: {
        name: payload.name,
        email: payload.email,
        noWa: payload.noWa,
        password: hashedPassword,
        roleId: 2, // Cashier role
      },
    });

    return this.exclude(data, ['password']);
  };

  refreshToken = async (refresh) => {
    const payload = jwt.decode(refresh);

    const user = await this.db.user.findUnique({
      where: { email: payload.email },
    });
    if (!user) throw new NotFound('Akun tidak ditemukan');

    const access_token = await generateAccessToken(user);
    const refresh_token = await generateRefreshToken(user);
    return {
      user: this.exclude(user, ['password', 'apiToken', 'isVerified']),
      token: { access_token, refresh_token },
    };
  };

  getAllCashiers = async () => {
    const cashiers = await this.db.user.findMany({
      where: { roleId: 2 }, // 2 = kasir
      select: {
        id: true,
        name: true,
        email: true,
        noWa: true,
        roleId: true,
      },
      
    });

    return cashiers;
  };
}

export default AuthenticationService;
