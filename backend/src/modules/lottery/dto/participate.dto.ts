import { IsIn, IsOptional, IsString } from 'class-validator';

export class ParticipateDto {
  @IsOptional()
  @IsString()
  country?: string;

  @IsIn(['single', 'all'])
  option!: 'single' | 'all';
}
