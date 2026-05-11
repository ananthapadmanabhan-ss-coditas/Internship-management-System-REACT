import type { Track } from '../../services/Intern.service';
import styles from './Filter.module.scss'
import type { TrackProps } from './Filter.types';

const Filter=({onTrack}:TrackProps)=>{
  return(
    <div className={styles.contain}>
      <select name="track" defaultValue="all" onChange={(e)=>{
                e.preventDefault();
                const t=e.target.value;
                onTrack(t as Track)
              }}>
                <option value="all">All</option>
                <option value="REACT">REACT</option>
                <option value="NODE JS">NODE JS</option>
                <option value="JAVA">JAVA</option>
                <option value="ANGULAR">ANGULAR</option>
        </select>
    </div>
  );
}

export default Filter