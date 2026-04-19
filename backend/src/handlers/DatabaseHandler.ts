import { Handler, RequestWithBody, HandlerResponse } from './Handler';
import { BarcodeScan } from '../models/BarcodeScan';

export class DatabaseHandler extends Handler {
  protected canHandle(request: RequestWithBody): boolean {
    return true; // Este handler siempre puede manejar después de la validación
  }

  protected async process(request: RequestWithBody): Promise<HandlerResponse> {
    const { barcode, format = 'UNKNOWN', metadata = {} } = request.body;
    
    try {
      const newScan = await BarcodeScan.create({
        barcode,
        format,
        metadata
      });
      
      return {
        statusCode: 201,
        data: {
          id: newScan.id,
          barcode: newScan.barcode,
          format: newScan.format,
          scannedAt: newScan.scannedAt
        }
      };
    } catch (error) {
      return {
        statusCode: 500,
        data: null,
        error: `Database error: ${(error as Error).message}`
      };
    }
  }
}