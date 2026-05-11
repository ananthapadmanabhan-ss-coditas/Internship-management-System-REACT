import type { Intern } from "../../services/Intern.service";

export interface DataProps{
  data:Intern[];
  onEditClick:(intern:Intern)=>void;
  onDeleteClick:(intern:Intern)=>void;
}