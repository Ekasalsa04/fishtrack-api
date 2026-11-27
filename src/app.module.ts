import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SuppliersModule } from './suppliers/suppliers.module.js';
import { RawMaterialsModule } from './raw-materials/raw-materials.module.js';
import { ReceiptsModule } from './receipts/receipts.module.js';
import { SortingBatchesModule } from './sorting-batches/sorting-batches.module.js';
import { ProductsModule } from './products/products.module.js';
import { ProductionBatchesModule } from './production-batches/production-batches.module.js';
import { TrackingModule } from './tracking/tracking.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    SuppliersModule,
    RawMaterialsModule,
    ReceiptsModule,
    SortingBatchesModule,
    ProductsModule,
    ProductionBatchesModule,
    TrackingModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
