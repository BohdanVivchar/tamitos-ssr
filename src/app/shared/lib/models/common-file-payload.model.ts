
export interface CommonFilePayload {
  type: string;
  file: File;
  base64: any;
  name: string;
}

export enum ImageTypes {
  BASE64 = 'base64',
  FILE = 'file'
}
