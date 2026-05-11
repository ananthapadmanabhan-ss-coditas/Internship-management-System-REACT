import styles from './Header.module.scss'
import Add from '../Add/Add'
import type { HeaderProps } from './Header.types'

export default function Header({onAddClick}:HeaderProps){
  
  return(
    <div className={styles.header}>
      <span>INTERNS</span>
      <Add onClick={onAddClick}>Add</Add>
    </div>
  )
}