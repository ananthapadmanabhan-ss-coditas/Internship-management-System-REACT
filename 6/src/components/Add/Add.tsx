import styles from './Add.module.scss'
import type { AddProps } from './Add.types';
export default function Add({children,onClick}:AddProps){
  return(
    <>
    <button onClick={onClick} className={styles.add}>{children}</button>
    </>
  );
}