import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { RangeModule } from './range/range.module';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { WinstonModuleClass } from './winston/winston.module';

@Module({
  imports: [UserModule, RangeModule, PrismaModule, WinstonModuleClass],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
