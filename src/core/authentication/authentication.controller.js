import BaseController from '../../base/controller.base.js';
import AuthenticationService from './authentication.service.js';

class AuthenticationController extends BaseController {
  #service;

  constructor() {
    super();
    this.#service = new AuthenticationService();
  }

  login = this.wrapper(async (req, res) => {
    const data = await this.#service.login(req.body);
    return this.ok(res, data, 'Berhasil login!');
  });

  createCashier = this.wrapper(async (req, res) => {
    const data = await this.#service.createCashier(req.body);
    return this.ok(res, data, 'Kasir berhasil ditambahkan');
  });

  showAllCashiers = this.wrapper(async (req, res) => {
    const data = await this.#service.getAllCashiers();
    return this.ok(res, data, 'Daftar kasir berhasil diambil');
  });
  
  // authentication.controller.js
  requestPasswordReset = this.wrapper(async (req, res) => {
    const { email } = req.body;
    // await this.#service.requestPasswordReset(email);
    return this.ok(res, null, 'Link reset password telah dikirim ke email');
  });

  resetPassword = this.wrapper(async (req, res) => {
    const { token, newPassword } = req.body;
    await this.#service.resetPassword(token, newPassword);
    return this.ok(res, null, 'Password berhasil direset');
  });

  // authentication.controller.js
  changePassword = this.wrapper(async (req, res) => {
    const { newPassword } = req.body;
    const { email } = req.user; // Email from authenticated user (JWT token)

    const data = await this.#service.changePasswordByEmail(email, newPassword);
    return this.ok(res, data, 'Password berhasil diubah');
  });

  generateToken = this.wrapper(async (req, res) => {
    const data = await this.#service.generateToken(req.user.userId);
    return this.ok(res, data, 'Berhasil generate token');
  });

  refresh = this.wrapper(async (req, res) => {
    const data = await this.#service.refreshToken(req.body.refresh_token);
    return this.ok(res, data, 'Berhasil login!');
  });

  forgetPassword = this.wrapper(async (req, res) => {
    const data = await this.#service.forgetPassword(req.body);
    return this.ok(res, 'Jika email benar dan terdaftar, link telah dikirim');
  });

  resetPassword = this.wrapper(async (req, res) => {
    const data = await this.#service.resetPassword(req.body.token, req.body.newPassword);
    return this.ok(res, 'Password berhasil direset. Silakan Login kembali dengan password baru Anda.');
  })
}

export default AuthenticationController;
