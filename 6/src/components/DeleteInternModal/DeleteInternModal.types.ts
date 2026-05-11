import type { Intern } from "../../services/Intern.service";

export interface DeleteProps{
  selected:Intern;
  onDeleteSubmit:()=>void
}