import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Menu } from './entities/menu.entity';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,
  ) {}

  // 1. CREATE
  async create(createMenuDto: any): Promise<Menu> {
    const newItem = this.menuRepository.create(createMenuDto as object);
    return await this.menuRepository.save(newItem as Menu);
  }

  // 2. READ ALL
  async findAll(): Promise<Menu[]> {
    return await this.menuRepository.find();
  }

  // 3. READ ONE
  async findOne(id: number): Promise<Menu> {
    const item = await this.menuRepository.findOne({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Menu item with ID ${id} not found`);
    }
    return item;
  }

  // 4. UPDATE
  async update(id: number, updateMenuDto: any): Promise<Menu> {
    const item = await this.findOne(id);
    Object.assign(item, updateMenuDto);
    return await this.menuRepository.save(item);
  }

  // 5. DELETE
  async remove(id: number): Promise<{ message: string }> {
    const item = await this.findOne(id);
    await this.menuRepository.remove(item);
    return { message: `Menu item with ID ${id} successfully deleted` };
  }
}