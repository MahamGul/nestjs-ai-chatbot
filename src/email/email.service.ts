import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

@Injectable()
export class EmailService {
  private resend: Resend;
  constructor(private configService: ConfigService) {
  this.resend = new Resend(
    this.configService.get<string>('RESEND_API_KEY'),
  );
}

  async sendEmail(to: string, subject: string, message: string) {
    const { data, error } = await this.resend.emails.send({
      from: 'onboarding@resend.dev',
      to,
      subject,
      html: `<p>${message}</p>`,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
}