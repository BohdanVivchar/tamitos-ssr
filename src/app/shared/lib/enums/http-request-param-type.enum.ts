export enum HttpRequestParamType {
  PATH_PARAM = 'path',
  QUERY_PARAM = 'query',
  HEADER_PARAM = 'header',
  BODY_PARAM = 'body',
}

export enum HttpRequestBodyType {
  JSON = 'application/json',
  FORM_DATA = 'multipart/form-data',
}
