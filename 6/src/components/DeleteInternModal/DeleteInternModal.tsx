import type { DeleteProps } from "./DeleteInternModal.types";
import styles from './DeleteInternModal.module.scss'
import Add from "../Add/Add";
import { deletedIntern } from "../../services/Intern.service";

export default function DeletePopUp({selected,onDeleteSubmit}:DeleteProps){
const handleDeleteIntern=async()=>{
  await deletedIntern(selected);
  onDeleteSubmit();
}
const handleNoClick=()=>{
  onDeleteSubmit();
}
return(
  <>
  <div className={styles.modal}>
    <div className={styles.popup}>
      <div>ARE YOU SURE YOU WANT TO DELETE THIS INTERN?</div>
      <div className={styles.buttondiv}>
        <Add onClick={handleDeleteIntern}>Yes</Add>
        <Add onClick={handleNoClick}>No</Add>
      </div>
    </div>
  </div>
  </>
);
}