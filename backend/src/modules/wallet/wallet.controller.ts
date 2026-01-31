import { Body, Controller, Get, Post } from '@nestjs/common';
import { DebitDto } from './dto/debit.dto';
import { TopUpDto } from './dto/topup.dto';
import { WalletService } from './wallet.service';

@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get()
  getWallet() {
    return this.walletService.getWallet();
  }

  @Post('topup')
  topUp(@Body() payload: TopUpDto) {
    return this.walletService.topUp(payload);
  }

  @Post('debit')
  debit(@Body() payload: DebitDto) {
    return this.walletService.debit(payload);
  }
}
