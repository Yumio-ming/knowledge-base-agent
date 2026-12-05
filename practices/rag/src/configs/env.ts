import dotenv from 'dotenv';
import path from 'node:path';

export default dotenv.config({
  path: path.join(process.cwd(), '.env.local'),
});

export const env = {
  port: Number(process.env.PORT ?? 10000),
};