import { Controller, Get } from '@nestjs/common';
import { ContentService } from './content.service';

@Controller('content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('countries')
  listCountries() {
    return this.contentService.listCountries();
  }

  @Get('featured')
  listFeatured() {
    return this.contentService.listFeatured();
  }
}
