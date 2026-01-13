import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FileHelperService {
  async buildFile(event: any, key: string) {
    const name = event.target.files[0].name;
    const type = event.target.files[0].type;
    const newImage = {
      type: type,
      file: event.target.files[0],
      base64: await this.getBase64(event),
      name: name,
    };
    return newImage;
  }

  getBase64(event: any) {
    return new Promise((resolve) => {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  base64toFile(dataurl: string, filename: string) {
    const arr = dataurl?.split(','),
      mime = arr[0]?.match(/:(.*?);/)?.[1],
      bstr = atob(arr[1]);

    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  }
}
