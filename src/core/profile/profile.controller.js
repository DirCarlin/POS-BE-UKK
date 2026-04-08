import BaseController from "../../base/controller.base.js";
import { NotFound } from "../../exceptions/catch.execption.js";
import profileService from "./profile.service.js";

class profileController extends BaseController {
  #service;

  constructor() {
    super();
    this.#service = new profileService();
  }

  findAllProfile = this.wrapper(async (req, res) => {
    const data = await this.#service.findAllProfile(req.query);
    if (!data) throw new NotFound("profile tidak ditemukan");

    return this.ok(res, data, "profile berhasil didapatkan");
  });

  update = this.wrapper(async (req, res) => {
    const file = req.files;
    const body = req.body

    const data = await this.#service.update(req.params.id, body, file);
    return this.ok(res, data, "profile berhasil diperbarui");
  });

}

export default profileController;
