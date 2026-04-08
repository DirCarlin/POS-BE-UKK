import { profile } from "console";
import BaseService from "../../base/service.base.js";
import prisma from '../../config/prisma.db.js';


class profileService extends BaseService {
  constructor() {
    super(prisma);
  }
  // halo guys, tebak aku siapa
  findAllProfile = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.masterProfile.findMany({ ...q });

    const user = await this.db.user.findFirst({
      where: { noWA: data.noWa, roleId: 3 },
    });
    console.log(user);

    const result = data.map((profile) => ({
      id: profile.id,
      outletName: profile.outletName,
      noWa: profile.noWa,
      email: profile.email,
      image: profile.image,
      PPN: profile.PPN,
      imgUrl: baseUrl + '/file/load/' + profile.image,
    }));
    if (query.paginate) {
      const countData = await this.db.masterProfile.count({ where: q.where });
      return this.paginate(data, countData, q);
    }
    return result;
  };

  findProfile = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.masterProfile.findMany({ ...q });
    const user = await this.db.user.findFirst({
      where: { noWA: data.noWa, roleId: 3 },
    });

    const profile = await this.db.masterProfile.findUnique({
      where: { noWa: user.noWA },
      select: {
        id: true,
        outletName: true,
        noWa: true,
        email: true,
        image: true,
        PPN: true,
      },
    });

    if (!profile) return null;

    return {
      ...profile,
      image: profile.image ? baseUrl + profile.image : null,
    };
  };

  findProfile = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.Profile.findFirst({ ...q });
    return data;
  };

  create = async (payload, file) => {
    console.log('image', file);
    if (file && file.image && file.image.length > 0) {
      payload.image = file.image[0].path;
    }
    const data = await this.db.masterProfile.create({
      data: payload,
    });

    return data;
  };

  update = async (id, payload, file) => {
    console.log('image', payload);
    if (file && file.image && file.image.length > 0) {
      payload.image = file.image[0].path;
    }

    const data = await this.db.masterProfile.update({
      where: { id: Number(id) },
      data: payload,
    });

    return data;
  };


}

export default profileService;  
