import { Body, Controller, Get, Post } from '@nestjs/common';
import { ParticipateDto } from './dto/participate.dto';
import { LotteryService } from './lottery.service';

@Controller('lottery')
export class LotteryController {
  constructor(private readonly lotteryService: LotteryService) {}

  @Get('next')
  getNextDraw() {
    return this.lotteryService.getNextDraw();
  }

  @Post('participate')
  participate(@Body() payload: ParticipateDto) {
    return this.lotteryService.participate(payload);
  }
}
