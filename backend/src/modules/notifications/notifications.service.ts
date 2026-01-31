import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  listNotifications() {
    return [
      {
        type: 'lottery',
        message: 'Le tirage du mois est programmé pour le 30.',
      },
      {
        type: 'wallet',
        message: 'Votre solde est insuffisant pour participer.',
      },
    ];
  }
}
