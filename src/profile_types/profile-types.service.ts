import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProfileType } from './profile-type.entity';

@Injectable()
export class ProfileTypesService {
    constructor(
        @InjectRepository(ProfileType)
        private profileTypesRepository: Repository<ProfileType>,
    ) { }

    findAll(): Promise<ProfileType[]> {
        return this.profileTypesRepository.find();
    }

    async findOne(id: number): Promise<ProfileType> {
        const profileType = await this.profileTypesRepository.findOne({ where: { id } });
        if (!profileType) {
            throw new NotFoundException(`ProfileType with ID ${id} not found`);
        }
        return profileType;
    }
}