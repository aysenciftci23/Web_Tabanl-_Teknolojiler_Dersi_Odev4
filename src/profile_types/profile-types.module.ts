// profile-types.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileTypesService } from './profile-types.service';
import { ProfileTypesController } from './profile-types.controller';
import { ProfileType } from './profile-type.entity';

@Module({
    imports: [TypeOrmModule.forFeature([ProfileType])],
    controllers: [ProfileTypesController],
    providers: [ProfileTypesService],
    exports: [ProfileTypesService], // ✅ Bu çok önemli!
})
export class ProfileTypesModule { }