import { Injectable } from '@nestjs/common';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  getProfile() {
    return {
      firstName: 'Awa',
      lastName: 'Diallo',
      country: 'Sénégal',
      educationLevel: 'Secondaire',
      jobStatus: 'Étudiant',
      travelGoal: 'Études en Allemagne',
    };
  }

  updateProfile(payload: UpdateProfileDto) {
    return { status: 'updated', profile: payload };
  }
}
