import dotenv from 'dotenv';

dotenv.config();

export const env = {
  baseUrl: process.env.PRE_PROD_BASE_URL ?? 'https://ppstg.kasta.ua/',
  validUserEmail: process.env.PRE_PROD_VALID_USER_EMAIL ?? '',
  validUserPassword: process.env.PRE_PROD_VALID_USER_PASSWORD ?? '',
};

