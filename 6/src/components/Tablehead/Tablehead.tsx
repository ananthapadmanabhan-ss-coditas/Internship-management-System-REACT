import styles from './Tablehead.module.scss'
export default function Tablehead(){
  return(
    <thead className={styles.thead}>
      <tr>
        <th>Name</th>
        <th>Track</th>
        <th>Mentor</th>
        <th>Actions</th>
      </tr>
    </thead>
  );
}