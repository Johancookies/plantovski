import axios from 'axios';
import { ImaggaResponse } from '../models/types';

export class ImaggaProvider {
  private readonly apiKey: string;
  private readonly apiSecret: string;
  private readonly baseUrl = 'https://api.imagga.com/v2';

  constructor() {
    this.apiKey = process.env.IMAGGA_API_KEY || '';
    this.apiSecret = process.env.IMAGGA_API_SECRET || '';

    if (!this.apiKey || !this.apiSecret) {
      console.warn('Imagga API credentials are not set in environment variables.');
    }
  }

  public async getTags(imageUrl?: string, imageBase64?: string): Promise<ImaggaResponse> {
    const authHeader = 'Basic ' + Buffer.from(`${this.apiKey}:${this.apiSecret}`).toString('base64');
    
    let url = `${this.baseUrl}/tags`;
    let params = {};
    let response;

    if (imageUrl) {
      params = { image_url: imageUrl };
      response = await axios.get<ImaggaResponse>(url, {
        params,
        headers: {
          'Authorization': authHeader
        }
      });
    } else if (imageBase64) {
      const data = new URLSearchParams();
      data.append('image_base64', imageBase64);
      response = await axios.post<ImaggaResponse>(url, data, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });
    } else {
        throw new Error('Either imageUrl or imageBase64 must be provided');
    }

    return response.data;
  }
}
