// src/profiles/profile.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ProfileType } from '../profile_types/profile-type.entity';

@Entity('profiles')
export class Profile {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    username: string;

    @Column()
    password: string;

    @Column({ unique: true })
    email: string;

    @Column({ type: 'text', nullable: true })
    photo: string;

    @ManyToOne(() => ProfileType, (profileType) => profileType.profiles, {
        eager: true,
        onDelete: 'CASCADE'
    })
    @JoinColumn({ name: 'profileTypeId' })
    profileType: ProfileType;

    @Column()
    profileTypeId: number;
}