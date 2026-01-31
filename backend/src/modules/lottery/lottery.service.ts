import { Injectable } from '@nestjs/common';
import {
  LOTTERY_ALL_AMOUNT_FCFA,
  LOTTERY_SINGLE_AMOUNT_FCFA,
} from '../../common/constants';
import { ParticipateDto } from './dto/participate.dto';

@Injectable()
export class LotteryService {
  getNextDraw() {
    return {
      month: 'Juin',
      year: 2024,
      drawDate: '2024-06-30',
      options: [
        { type: 'single', amount: LOTTERY_SINGLE_AMOUNT_FCFA },
        { type: 'all', amount: LOTTERY_ALL_AMOUNT_FCFA },
      ],
    };
  }

  participate(payload: ParticipateDto) {
    const amount =
      payload.option === 'all'
        ? LOTTERY_ALL_AMOUNT_FCFA
        : LOTTERY_SINGLE_AMOUNT_FCFA;

    return {
      status: 'registered',
      country: payload.country ?? 'Tous pays',
      option: payload.option,
      amount,
    };
  }
}
