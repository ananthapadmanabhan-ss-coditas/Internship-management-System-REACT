import TableBody from "../TableBody/TableBody";
import Tablehead from "../Tablehead/Tablehead";
import type { DataProps } from "./Table.types";
import styles from './Table.module.scss'

export default function Table({data,onEditClick,onDeleteClick}:DataProps){
  return(
    <table className={styles.table}>
    <Tablehead></Tablehead>
    <TableBody data={data} onEditClick={onEditClick} onDeleteClick={onDeleteClick}></TableBody>
    </table>   
  );
}