import type { Editprops } from "./EditInternModal.types";
import styles from './EditInternModal.module.scss'
import { useRef } from "react";
import { updateIntern, type Track } from "../../services/Intern.service";

export default function EditPopUp({selected,onEditSubmit}:Editprops){
  let name=useRef<string>(selected.Name);
  let track=useRef<Track>(selected.Track); 
  let mentor=useRef<string>(selected.Mentor);
  const handleEditEvent=async()=>{
    const intern={
      id:selected.id,
      Name:name.current,
      Track:track.current,
      Mentor:mentor.current
    }   
    await updateIntern(intern)
    onEditSubmit();
  }
  return(
    <div className={styles.modal}>
      <form className={styles.popup}>
        <div className={styles.heading}>
          Edit Intern
        </div>
        <div className={styles.form}>
            <label>Name: 
              <input type="text" defaultValue={selected.Name} onChange={(e)=>{
                e.preventDefault();
                name.current=e.target.value;
              }}/>
            </label>
        </div>
        <div className={styles.form}>
            <label>Track: 
              <select name="track" defaultValue={selected.Track} onChange={(e)=>{
                e.preventDefault();
                track.current=e.target.value as Track;
              }}>                
                <option value="REACT">REACT</option>
                <option value="NODE JS">NODE JS</option>
                <option value="JAVA">JAVA</option>
                <option value="ANGULAR">ANGULAR</option>
              </select>
            </label>
          </div>
           <div className={styles.form}>
            <label>Mentor: 
              <input type="text" defaultValue={selected.Mentor} onChange={(e)=>{
                e.preventDefault();
                mentor.current=e.target.value;
              }}/>
            </label>
          </div>
          <div className={styles.heading}>
            <button onClick={(e)=>{
              e.preventDefault()
              handleEditEvent()}}>SAVE CHANGES</button>
          </div>
      </form>
    </div>
  );
}