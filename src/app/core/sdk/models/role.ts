import {ComponentObject, Feature, Page} from './permissions';

export class Role {
  id?: string;
  name: string;
  pages?: Page[];
  components?: ComponentObject[];
  features?: Feature[];
}
