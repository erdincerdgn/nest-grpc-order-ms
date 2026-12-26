import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrderModule } from './order/order.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 5432),
        database: configService.get<string>('DB_NAME', 'micro_order'),
        username: configService.get<string>('DB_USERNAME', 'kevin'),
        password: configService.get<string>('DB_PASSWORD', ''),
        entities: ['dist/**/*.entity.{ts,js}'],
        synchronize: true, // Üretim (production) ortamında false yapılmalıdır!
      }),
    }),

    OrderModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
