import { Injectable } from '@nestjs/common';

@Injectable()
export class PartnersService {
  listPartners() {
    return [
      {
        name: 'Centre DAVRANE Mobilité',
        country: 'Côte d’Ivoire',
        role: 'Formation et accompagnement',
      },
      {
        name: 'Alliance Visa Plus',
        country: 'Sénégal',
        role: 'Support visa et orientation',
      },
    ];
  }
}
