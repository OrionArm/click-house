import dotenv from 'dotenv';
import path from 'path';

// Загружаем .env из корня проекта (на уровень выше backend)
const envPath = path.resolve(__dirname, '../../.env');
console.log('🚀 ~ envPath:', envPath);
dotenv.config({ path: envPath });

export const config = {
  PORT: Number(process.env.PORT ?? 4000),
  HOST: process.env.HOST ?? '0.0.0.0',
};
