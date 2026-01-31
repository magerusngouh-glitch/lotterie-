import { Injectable } from '@nestjs/common';

@Injectable()
export class ContentService {
  listCountries() {
    return ['Allemagne', 'Canada', 'Angleterre', 'États-Unis'];
  }

  listFeatured() {
    return [
      {
        country: 'Allemagne',
        type: 'video',
        title: 'Comprendre le visa et l’intégration',
      },
      {
        country: 'Canada',
        type: 'article',
        title: 'Droits et devoirs du résident temporaire',
      },
    ];
  }
}
