// src/profiles/profiles.controller.ts
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    BadRequestException,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create_profile.dto';
import { UpdateProfileDto } from './dto/update_profile.dto';

@Controller('profiles')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) { }

    @Post()
    @UsePipes(new ValidationPipe({ transform: true }))
    async create(@Body() createProfileDto: CreateProfileDto) {
        if (createProfileDto.password !== createProfileDto.confirmPassword) {
            throw new BadRequestException('Password and confirm password do not match');
        }
        return this.profilesService.create(createProfileDto);
    }

    @Get()
    findAll() {
        return this.profilesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.profilesService.findOne(+id);
    }

    @Patch(':id')
    @UsePipes(new ValidationPipe({ transform: true, skipMissingProperties: true }))
    async update(
        @Param('id') id: string,
        @Body() updateProfileDto: UpdateProfileDto,
    ) {
        if (updateProfileDto.password && updateProfileDto.password !== updateProfileDto.confirmPassword) {
            throw new BadRequestException('Password and confirm password do not match');
        }
        return this.profilesService.update(+id, updateProfileDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.profilesService.remove(+id);
    }
}