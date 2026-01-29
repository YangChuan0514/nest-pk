import { Module } from '@nestjs/common';
import { RangeController } from './range.controller';
import { RangeService } from './range.service';
import { UserModule } from 'src/user/user.module';

@Module({
  // 依赖注入 引入外部模块在当前模块中使用
  imports: [UserModule],
  // 控制器 必须于服务一起使用，其中不存在一个都会报错
  controllers: [RangeController],
  // 服务
  providers: [RangeService],
  // 导出服务，给其他模块使用
  exports: [RangeService],
})
export class RangeModule {}
