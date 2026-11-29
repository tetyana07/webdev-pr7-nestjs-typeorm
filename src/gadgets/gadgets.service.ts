import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { GadgetEntity } from './entities/gadget.entity';
import { CreateGadgetDto } from './dto/create-gadget.dto';
import { UpdateGadgetDto } from './dto/update-gadget.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';

@Injectable()
export class GadgetsService {
  constructor(
    @InjectRepository(GadgetEntity)
    private readonly gadgetRepo: Repository<GadgetEntity>,
  ) {}

  async create(dto: CreateGadgetDto): Promise<GadgetEntity> {
    const gadget = this.gadgetRepo.create(dto);
    return await this.gadgetRepo.save(gadget);
  }

  async findAll(query: PaginationQueryDto) {
     const {
      page = 1,
      limit = 10,
      search,
      sortBy = 'createdAt',
      order = 'DESC',
    } = query;
    const skip = (page - 1) * limit;

    const [items, total] = await this.gadgetRepo.findAndCount({
      where: search ? { title: ILike(`%${search}%`) } : {},
      order: { [sortBy]: order },
      skip,
      take: limit,
    });

    return {
      data: items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<GadgetEntity> {
    const gadget = await this.gadgetRepo.findOneBy({ id });
    if (!gadget) {
      throw new NotFoundException(`Сутність з ID ${id} не знайдена`);
    }
    return gadget;
  }

  async update(id: string, dto: UpdateGadgetDto): Promise<GadgetEntity> {
    const gadget = await this.findOne(id);
    Object.assign(gadget, dto);
    return await this.gadgetRepo.save(gadget);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.gadgetRepo.softDelete(id);
  }

  async restore(id: string) {
    const result = await this.gadgetRepo.restore(id);
    if (!result.affected) {
      throw new NotFoundException(`Сутність з ID ${id} не знайдена`);
    }
    return { message: 'Сутність успішно відновлена' };
  }
}