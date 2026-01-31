import { Injectable } from '@nestjs/common';
import { MIN_WALLET_BALANCE_FCFA } from '../../common/constants';
import { DebitDto } from './dto/debit.dto';
import { TopUpDto } from './dto/topup.dto';

@Injectable()
export class WalletService {
  private balance = 1250;

  getWallet() {
    return {
      currency: 'FCFA',
      balance: this.balance,
      minBalance: MIN_WALLET_BALANCE_FCFA,
      status: this.balance >= MIN_WALLET_BALANCE_FCFA ? 'active' : 'blocked',
    };
  }

  topUp(payload: TopUpDto) {
    this.balance += payload.amount;
    return {
      status: 'credited',
      amount: payload.amount,
      balance: this.balance,
      message: 'Recharge en attente de confirmation Mobile Money',
    };
  }

  debit(payload: DebitDto) {
    const projectedBalance = this.balance - payload.amount;
    if (projectedBalance < MIN_WALLET_BALANCE_FCFA) {
      return {
        status: 'blocked',
        balance: this.balance,
        minBalance: MIN_WALLET_BALANCE_FCFA,
        message: 'Débit refusé: solde minimum requis',
      };
    }

    this.balance = projectedBalance;
    return {
      status: 'debited',
      amount: payload.amount,
      balance: this.balance,
      message: 'Débit mensuel appliqué',
    };
  }
}
