import { Request, Response } from 'express';
import { Handler } from '../handlers/Handler';
import { ValidationHandler } from '../handlers/ValidationHandler';
import { DatabaseHandler } from '../handlers/DatabaseHandler';
import { StatsHandler } from '../handlers/StatsHandler';

export class BarcodeController {
  private handlerChain: Handler;

  constructor() {
    // Construir cadena de handlers: Validation -> Database -> Stats
    const validationHandler = new ValidationHandler();
    const databaseHandler = new DatabaseHandler();
    const statsHandler = new StatsHandler();
    
    validationHandler.setNext(databaseHandler).setNext(statsHandler);
    this.handlerChain = validationHandler;
  }

  async createScan(req: Request, res: Response) {
    const requestWrapper = {
      body: req.body,
      params: req.params,
      query: req.query
    };
    
    const response = await this.handlerChain.handle(requestWrapper);
    
    res.status(response.statusCode).json({
      success: response.statusCode < 400,
      data: response.data,
      error: response.error
    });
  }
}