
import BaseService from "../../base/service.base.js";

import prisma from '../../config/prisma.db.js';

class productService extends BaseService {
  constructor() {
    super(prisma);
  }

  findAll = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.Product.findMany({ ...q });

    if (query.paginate) {
      const countData = await this.db.Product.count({ where: q.where });
      return this.paginate(data, countData, q);
    }
    return data;
  };

  findById = async (id) => {
    const product = await this.db.Product.findUnique({
      where: { id: Number(id) }
    });

    return product;
  };

  create = async (payload, file) => {
      if (file) {
        payload.img = file.path; // simpan path file
      }

    const data = await this.db.Product.create({ data: payload });
    return data;
  };

  update = async (id, payload) => {
    const data = await this.db.Product.update({
      where: { id: Number(id) },
      data: payload,
    });
    return data;
  };

  delete = async (id) => {
    const data = await this.db.Product.delete({ where: { id: Number(id) } });
    return data;
  };
}

export default productService;

