import BaseService from "../../base/service.base.js";
import prisma from '../../config/prisma.db.js';


class customerService extends BaseService {
  constructor() {
    super(prisma);
  }

  findAll = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.Customer.findMany({ ...q });

    if (query.paginate) {
      const countData = await this.db.Customer.count({ where: q.where });
      return this.paginate(data, countData, q);
    }
    return data;
  };

  findById = async (id) => {
    const data = await this.db.Customer.findUnique({ where: { id: Number(id) } });
    return data;
  };

  create = async (payload) => {
    const data = await this.db.Customer.create({ data: payload });
    return data;
  };

  update = async (id, payload) => {
    const data = await this.db.Customer.update({ where: { id: Number(id) }, data: payload });
    return data;
  };

  delete = async (id) => {
    const data = await this.db.Customer.delete({ where: { id: Number(id) } });
    return data;
  };
}

export default customerService;  
