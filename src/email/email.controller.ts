import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { EmailService } from './email.service';
import { EmailDto } from './dto/email.dto';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @ApiBody({ type: EmailDto })
  @Post()
  async sendEmail(@Body() body: EmailDto) {
    const result = await this.emailService.sendEmail(
      body.to,
      body.subject,
      body.message,
    );

    return {
      message: 'Email sent successfully',
      result,
    };
  }
}