// src/seed.ts
import { DataSource } from 'typeorm';
import { ProfileType } from './profile_types/profile-type.entity';

async function bootstrap() {
    const AppDataSource = new DataSource({
        type: 'postgres',
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: '123456',
        database: 'profile_db',
        entities: [ProfileType],
        synchronize: false,
    });

    await AppDataSource.initialize();

    const profileTypeRepository = AppDataSource.getRepository(ProfileType);

    // Mevcut profile type'ları kontrol et
    const existingTypes = await profileTypeRepository.find();
    if (existingTypes.length === 0) {
        const profileTypes = [
            { name: 'Admin' },
            { name: 'User' },
            { name: 'Moderator' },
            { name: 'Guest' }
        ];

        for (const type of profileTypes) {
            const profileType = profileTypeRepository.create(type);
            await profileTypeRepository.save(profileType);
            console.log(`Created: ${type.name}`);
        }
        console.log('Profile types seeded successfully!');
    } else {
        console.log('Profile types already exist:', existingTypes);
    }

    await AppDataSource.destroy();
}

bootstrap().catch(console.error);