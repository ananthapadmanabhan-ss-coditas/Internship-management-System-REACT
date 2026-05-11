import { useRef } from 'react';
import styles from './AddInternModal.module.scss'
import { addIntern, type Track} from '../../services/Intern.service';
import type { AddProps } from './AddInternModal.types';

export default function AddPopUp({onAddSubmit}:AddProps){
  let name=useRef<string>("");
  let track=useRef<Track>("None"); ///track blocker i have to fix this later
  let mentor=useRef<string>("");
  const handleSaveClick=async ()=>{
    if(name.current===""||track.current==="None"||mentor.current===""){
      alert("please fill in all the details");
      onAddSubmit();
    }
    const intern={
      Name:name.current,
      Track:track.current,
      Mentor:mentor.current
    }   
    await addIntern(intern);
  }
  return(
    <div className={styles.modal}>
        <form className={styles.popup}>
          <div className={styles.heading}>
            <span>Add Intern</span>
          </div>
          <div className={styles.form}>
            <label>Name: 
              <input type="text" onChange={(e)=>{
                e.preventDefault();
                name.current=e.target.value;
              }}/>
            </label>
          </div>
          <div className={styles.form}>
            <label>Track: 
              <select name="track" onChange={(e)=>{
                e.preventDefault();
                track.current=e.target.value as Track;
              }} defaultValue={"None"}>
                
                <option value="REACT">REACT</option>
                <option value="NODE JS">NODE JS</option>
                <option value="None">None</option>
                <option value="JAVA">JAVA</option>
                <option value="ANGULAR">ANGULAR</option>
              </select>
            </label>
          </div>
          <div className={styles.form}>
            <label>Mentor: 
              <input type="text" onChange={(e)=>{
                e.preventDefault();
                mentor.current=e.target.value;
              }}/>
            </label>
          </div>
          <div className={styles.heading}>
            <button onClick={(e)=>{
              e.preventDefault()
              handleSaveClick()}}>SAVE</button>
          </div>
        </form>
    </div>
  );
}