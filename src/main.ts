import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { config } from 'dotenv';



config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

const cookieParser = require('cookie-parser');
app.use(cookieParser());



  // --- Enable CORS for frontend
  app.enableCors({
    origin: 'http://localhost:3000', // your Next.js frontend
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true, // needed if using cookies
  });

  // --- Swagger setup
  const swaggerConfig = new DocumentBuilder()
    .setTitle('API example')
    .setDescription('The API description')
    .setVersion('1.0')
    .addTag('api')
    .build();
    
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
