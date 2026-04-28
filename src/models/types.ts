export interface ImaggaTag {
  confidence: number;
  tag: {
    en: string;
  };
}

export interface ImaggaResponse {
  result?: {
    tags: ImaggaTag[];
  };
  status: {
    text: string;
    type: string;
  };
}

export interface ClassificationResponse {
  category: 'Aprovechables' | 'Orgánicos' | 'No Aprovechables' | 'Desconocido';
  color: 'Blanco' | 'Verde' | 'Negro' | 'Gris';
  confidence: number;
  detectedTags: string[];
}
