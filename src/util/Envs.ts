export const NODE_ENV = process.env.NODE_ENV?.toLowerCase() ?? 'development';
export const APP_NAME = process.env.APP_NAME ?? 'NodeJS API';
export const VERSION = process.env.npm_package_version ?? 'N/A';
export const PACKAGE_NAME = process.env.npm_package_name ?? 'N/A';
export const APP_URL = process.env.APP_URL ?? 'http://localhost:3000';
export const PORT = process.env.PORT ?? '3000';
//Base de datos
export const DB_HOST = process.env.DB_HOST ?? 'localhost';
export const DB_PORT = process.env.DB_PORT ?? '27017';
export const DB_USER = process.env.DB_USER ?? '';
export const DB_PASS = process.env.DB_PASS ?? '';
export const DB_NAME = process.env.DB_NAME ?? 'test';

export const APP_DEBUG = (process.env.APP_DEBUG ?? false) === 'true';
