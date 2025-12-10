import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { BadRequestException } from '@nestjs/common';

// Uploads klasörünü oluştur
export const createUploadFolder = () => {
    const uploadPath = './uploads';
    if (!existsSync(uploadPath)) {
        mkdirSync(uploadPath, { recursive: true });
    }
};

// Sadece resim dosyalarına izin ver
export const imageFileFilter = (req: any, file: Express.Multer.File, callback: any) => {
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
        return callback(new BadRequestException('Only image files are allowed!'), false);
    }
    callback(null, true);
};

// Dosya adını düzenle (rastgele isim ver)
export const editFileName = (req: any, file: Express.Multer.File, callback: any) => {
    const name = file.originalname.split('.')[0];
    const fileExtName = extname(file.originalname);
    const randomName = Array(4)
        .fill(null)
        .map(() => Math.round(Math.random() * 16).toString(16))
        .join('');
    callback(null, `${name}-${randomName}${fileExtName}`);
};