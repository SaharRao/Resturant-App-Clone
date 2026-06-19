import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';
import { Menu } from './entities/menu.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Menu])], // TypeORM ko Menu Entity ka bataya
  controllers: [MenuController],
  providers: [MenuService],
})
export class MenuModule {}