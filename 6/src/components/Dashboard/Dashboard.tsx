import styles from './Dashboard.module.scss'
import type { Intern } from "../../services/Intern.service";
import Table from "../Table/Table";
import type { DashboardProps } from './Dashboard.types';

export default function Dashboard({ interns,onEditClick,onDeleteClick }:DashboardProps) {    
  if (interns.length === 0) {
    return;
  }
  return (
    <main className={styles.main}>
      <Table data={interns} onEditClick={onEditClick} onDeleteClick={onDeleteClick}></Table>
    </main>
  );
}