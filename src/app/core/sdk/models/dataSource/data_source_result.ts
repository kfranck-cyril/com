
export interface DataSourceResult<T> {
    id?: number;
    name: string;
    type_data_source: string;
    params: T;
    description: string;
  }