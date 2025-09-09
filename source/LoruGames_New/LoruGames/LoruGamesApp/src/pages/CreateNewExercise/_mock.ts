// eslint-disable-next-line import/no-extraneous-dependencies
import type { Request, Response } from 'express';

export default {
  'POST  /api/exercises': (_: Request, res: Response) => {
    //console.log(_.body);
    
    res.send({ message: 'Ok' });
  },
};
