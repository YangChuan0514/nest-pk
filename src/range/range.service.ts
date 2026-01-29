import { Injectable } from '@nestjs/common';

@Injectable()
export class RangeService {
  getRanges(num: number) {
    if (!num || num < 1 || Number.isNaN(num)) {
      return { code: 1, data: [], message: 'num is not a number' };
    }
    const data: string[] = [];
    for (let i = 0; i < num; i++) {
      data.push(`${i + 1}`);
    }
    return { code: 0, data, message: 'success get ranges' };
  }
}
