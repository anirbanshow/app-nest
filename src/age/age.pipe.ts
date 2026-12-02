import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class AgePipe implements PipeTransform {
  transform(value: string, metadata: ArgumentMetadata) {

    const age = parseInt(value);

    if (isNaN(age)) {
      throw new BadRequestException('Age must be a number');
    }

    if (age < 18) {
      throw new BadRequestException('Age must be at least 18');
    }

    return age;
  }
}
