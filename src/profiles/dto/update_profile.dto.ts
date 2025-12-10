// src/profiles/dto/update_profile.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateProfileDto } from './create_profile.dto';

export class UpdateProfileDto extends PartialType(CreateProfileDto) { }