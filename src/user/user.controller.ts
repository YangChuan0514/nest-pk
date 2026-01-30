import {
  Controller,
  Get,
  Post,
  // Logger,
  LoggerService,
  Inject,
} from '@nestjs/common';
import { UserService } from './user.service';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
@Controller('user')
export class UserController {
  // private readonly logger = new Logger(UserController.name);

  constructor(
    private userService: UserService,
    @Inject(WINSTON_MODULE_NEST_PROVIDER)
    private readonly logger: LoggerService,
  ) {
    // this.logger.log('getUsers');
    // this.logger.error('getUsers error');
    // this.logger.warn('getUsers warn');
    // this.logger.debug('getUsers debug');
    // this.logger.verbose('getUsers verbose');
    logger.log('1111');
  }
  @Get('')
  getUsers(): any {
    return this.userService.getUsers();
  }
  @Post('')
  addUsers(): any {
    return this.userService.addUsers();
  }
}
