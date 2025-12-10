// src/profiles/profiles.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Profile } from './profile.entity';
import { CreateProfileDto } from './dto/create_profile.dto';
import { UpdateProfileDto } from './dto/update_profile.dto';
import { ProfileType } from '../profile_types/profile-type.entity';

@Injectable()
export class ProfilesService {
    constructor(
        @InjectRepository(Profile)
        private profilesRepository: Repository<Profile>,
        @InjectRepository(ProfileType)
        private profileTypesRepository: Repository<ProfileType>,
    ) { }

    async findAll(): Promise<Profile[]> {
        return this.profilesRepository.find({
            relations: ['profileType'],
        });
    }

    async findOne(id: number): Promise<Profile> {
        const profile = await this.profilesRepository.findOne({
            where: { id },
            relations: ['profileType'],
        });
        if (!profile) {
            throw new NotFoundException(`Profile with ID ${id} not found`);
        }
        return profile;
    }

    async create(createProfileDto: CreateProfileDto): Promise<Profile> {
        // ProfileType'ı isme göre bul
        const profileType = await this.profileTypesRepository.findOne({
            where: { name: createProfileDto.profileType }
        });

        if (!profileType) {
            throw new NotFoundException(`ProfileType with name ${createProfileDto.profileType} not found`);
        }

        // Password hashleme
        const hashedPassword = await bcrypt.hash(createProfileDto.password, 12);

        // Profile oluştur
        const profile = this.profilesRepository.create({
            username: createProfileDto.username,
            email: createProfileDto.email,
            password: hashedPassword,
            profileTypeId: profileType.id,
            photo: createProfileDto.photo,
        });

        return await this.profilesRepository.save(profile);
    }

    async update(id: number, updateProfileDto: UpdateProfileDto): Promise<Profile> {
        const profile = await this.findOne(id);

        let profileTypeId = profile.profileTypeId;

        // Eğer profileType güncelleniyorsa
        if (updateProfileDto.profileType) {
            const profileType = await this.profileTypesRepository.findOne({
                where: { name: updateProfileDto.profileType }
            });

            if (!profileType) {
                throw new NotFoundException(`ProfileType with name ${updateProfileDto.profileType} not found`);
            }
            profileTypeId = profileType.id;
        }

        const updateData: any = {
            username: updateProfileDto.username || profile.username,
            email: updateProfileDto.email || profile.email,
            profileTypeId: profileTypeId,
            photo: updateProfileDto.photo !== undefined ? updateProfileDto.photo : profile.photo,
        };

        // Password güncelleniyorsa
        if (updateProfileDto.password) {
            updateData.password = await bcrypt.hash(updateProfileDto.password, 12);
        }

        await this.profilesRepository.update(id, updateData);
        return this.findOne(id);
    }

    async remove(id: number): Promise<void> {
        const result = await this.profilesRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Profile with ID ${id} not found`);
        }
    }
}