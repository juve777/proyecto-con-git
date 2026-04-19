import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  async sendBarcode(barcode: string, format?: string, metadata?: object) {
    const response = await axios.post(`${API_BASE_URL}/barcode/scan`, {
      barcode,
      format,
      metadata
    });
    return response.data;
  },
  
  async getStats() {
    const response = await axios.get(`${API_BASE_URL}/barcode/scan?action=stats`);
    return response.data;
  }
};