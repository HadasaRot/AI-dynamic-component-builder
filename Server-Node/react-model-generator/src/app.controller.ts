import { Controller, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('text')
  receiveText(@Body('text') text: string): Promise<{ json: any[], jsx: string }> {
    console.log("Received text:", text);
    return this.appService.respondToName(text);
  }
}


