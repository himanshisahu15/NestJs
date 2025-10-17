import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/user.entity';
import { OrderModule } from './order/order.module';
import { Order } from './order/order.entity';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { CustomThrottlerGuard } from './auth/rate.throttler';

@Module({
  imports: [
    //used to load env variables and make them globally available
    ConfigModule.forRoot({
      isGlobal: true, // available everywhere without importing again
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '3306', 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      entities: [User, Order],
      synchronize: true,
    }),

    UserModule,
    OrderModule,
    AuthModule,
    ThrottlerModule.forRoot([
          {
            ttl: 60000,
            limit: 10,
          },
        ]),
  ],
  providers:[
    {
      provide:APP_GUARD,
      useClass:CustomThrottlerGuard
    }
  ]

})
export class AppModule { }

//ConfigModule comes from the @nestjs/config package.

//It’s used to manage application configuration such as environment variables (.env) and configuration settings in a centralized way.
