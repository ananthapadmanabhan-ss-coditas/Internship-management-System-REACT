import type { Intern } from "../../services/Intern.service";

export interface DashboardProps{
  interns:Intern[];
  onEditClick:(intern:Intern)=>void;
  onDeleteClick:(intern:Intern)=>void;
}