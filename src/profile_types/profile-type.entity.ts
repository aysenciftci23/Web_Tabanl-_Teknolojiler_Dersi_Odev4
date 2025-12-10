import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Profile } from '../profiles/profile.entity';

@Entity()
export class ProfileType {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    name: string;

    @OneToMany(() => Profile, profile => profile.profileType)
    profiles: Profile[];
}