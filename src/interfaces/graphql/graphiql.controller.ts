import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ruruHTML } from 'ruru/server';
import config from '../../shared/config/app.config';

@Controller()
export class GraphiqlController {
  @Get('/graphiql')
  graphiql(@Res() res: Response) {
    if (config.nodeEnv === 'production') {
      return res.status(404).send('Not found');
    }
    res.type('html');
    return res.send(ruruHTML({ endpoint: '/graphql' }));
  }
}
