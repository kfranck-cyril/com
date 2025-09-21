import {User} from "./user";

export class UserAuthentication {
  token?: string;
  user?: User;
}
export class UserObject {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roleId?: string;
  role?: RoleObject;
}
export class RoleObject {
  id: number;
  key: string;
  pages: any;
}
