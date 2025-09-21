export class Page {
  id?: string;
  key?: string;
  value?: string;
  components?: ComponentObject[]
}
export class ComponentObject {
  id?: string;
  key?: string;
  value?: string;
  pageId?:string;
  features?: Feature[];
  params?: Param[];
}
export class Param {
  id?: string;
  key?: string;
  value?: string;
  componentId?:string;
}
export class Feature {
  id?: string;
  key?: string;
  value?: string;
  componentId?:string;
  checked?: boolean;
}
