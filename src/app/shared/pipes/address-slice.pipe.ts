import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addressSlice',
  standalone:true,
})
export class AddressSlicePipe implements PipeTransform {
  transform(
    address: string,
    fromLeft = 12,
    fromRight = 3
  ): string {
    return `${address?.slice(0, fromLeft)}...${address?.slice(
      address.length - fromRight,
      address.length
    )}`;
  }
}
