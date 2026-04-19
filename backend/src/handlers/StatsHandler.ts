import { Handler, RequestWithBody, HandlerResponse } from './Handler';
import { BarcodeScan } from '../models/BarcodeScan';
import { sequelize } from '../db/config';

export class StatsHandler extends Handler {
  protected canHandle(request: RequestWithBody): boolean {
    return request.query?.action === 'stats';
  }

  protected async process(request: RequestWithBody): Promise<HandlerResponse> {
    try {
      const totalScans = await BarcodeScan.count();
      const lastScans = await BarcodeScan.findAll({
        limit: 10,
        order: [['scannedAt', 'DESC']]
      });
      
      const formatStats = await BarcodeScan.findAll({
        attributes: [
          'format',
          [sequelize.fn('COUNT', sequelize.col('format')), 'count']
        ],
        group: ['format']
      });
      
      return {
        statusCode: 200,
        data: {
          totalScans,
          lastScans,
          formatStats
        }
      };
    } catch (error) {
      return {
        statusCode: 500,
        data: null,
        error: 'Error fetching stats'
      };
    }
  }
}
// StatsHandler (opcional-para  obtener estadisticas)