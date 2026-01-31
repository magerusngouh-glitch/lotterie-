import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ProfileModule } from './profile/profile.module';
import { WalletModule } from './wallet/wallet.module';
import { LotteryModule } from './lottery/lottery.module';
import { ContentModule } from './content/content.module';
import { PartnersModule } from './partners/partners.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    AuthModule,
    ProfileModule,
    WalletModule,
    LotteryModule,
    ContentModule,
    PartnersModule,
    NotificationsModule,
  ],
})
export class AppModule {}
