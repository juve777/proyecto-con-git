import { Handler, RequestWithBody, HandlerResponse } from './Handler';

export class ValidationHandler extends Handler {
  protected canHandle(request: RequestWithBody): boolean {
    return request.body && request.body.barcode;
  }

  protected async process(request: RequestWithBody): Promise<HandlerResponse> {
    const { barcode, format } = request.body;
    
    if (!barcode || barcode.trim().length === 0) {
      return {
        statusCode: 400,
        data: null,
        error: 'Barcode is required'
      };
    }

    if (format && typeof format !== 'string') {
      return {
        statusCode: 400,
        data: null,
        error: 'Format must be a string'
      };
    }

    // Validación exitosa - pasa al siguiente handler
    if (this.nextHandler) {
      return this.nextHandler.handle(request);
    }
    
    return {
      statusCode: 200,
      data: { validated: true }
    };
  }
}