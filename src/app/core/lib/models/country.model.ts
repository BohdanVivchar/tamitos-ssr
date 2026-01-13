/* tslint:disable */
/* eslint-disable */
export interface Country {
  id?: string;
  iso_alpha2?: string;
  iso_alpha3?: string;
  iso_numeric3?: string;
  name?: string;
  native_name?: string;
  region?: string;
  subregion?: string;
  timezones?: Array<string>;
}

export interface CountryList {
  [region: string]: Array<Country>;
}
