import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS Enable kiya taake Frontend Bina Kisi Error Ke Connect Ho Sakey
  app.enableCors({
    origin: '*', // Development ke liye sab allowed hai
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Server port configure ki
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`\n🚀 Backend Server successfully running on: http://localhost:${port}\n`);
}
bootstrap();