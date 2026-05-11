import type { Intern } from "../../services/Intern.service";

export interface Editprops{
  selected:Intern;
  onEditSubmit:()=>void
}