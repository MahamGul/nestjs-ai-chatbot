import { Controller, Post, Body } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { ChatDto } from './dto/chat.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @ApiBody({ type: ChatDto })
  @Post()
  chat(@Body() body: ChatDto) {
    return this.chatService.chat(body.message);
  }
}