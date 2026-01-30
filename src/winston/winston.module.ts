import { Module } from '@nestjs/common';
import * as winston from 'winston';
import {
  utilities as nestWinstonModuleUtilities,
  WinstonModule,
} from 'nest-winston';
import DailyRotateFile from 'winston-daily-rotate-file';
const isEnv = process.env.NODE_ENV === 'development';
function createDailyRotateTransport(level: string, filename: string) {
  return new DailyRotateFile({
    level: level,
    filename: `${filename}-%DATE%.log`,
    dirname: 'logs',
    datePattern: 'YYYY-MM-DD-HH',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.simple(),
    ),
  });
}
@Module({
  imports: [
    WinstonModule.forRoot({
      transports: [
        // 控制台输出
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.ms(),
            nestWinstonModuleUtilities.format.nestLike('MyApp', {
              colors: true,
              prettyPrint: true,
              processId: true,
              appName: true,
            }),
          ),
        }),
        ...(isEnv
          ? []
          : [
              createDailyRotateTransport('warn', 'error'),
              createDailyRotateTransport('info', 'app'),
            ]),
        // // 错误日志存放文件
        // new winston.transports.File({
        //   filename: 'error.log',
        //   level: 'error',
        //   format: winston.format.combine(
        //     winston.format.timestamp(),
        //     nestWinstonModuleUtilities.format.nestLike('MyApp', {
        //       colors: true,
        //       prettyPrint: true,
        //       processId: true,
        //       appName: true,
        //     }),
        //   ),
        // }),
      ],
    }),
  ],
})
export class WinstonModuleClass {}
