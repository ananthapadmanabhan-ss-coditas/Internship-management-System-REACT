import Add from "../Add/Add"
import type { TableBodyProps } from "./TableBody.types"

const TableBody=({data,onEditClick,onDeleteClick}:TableBodyProps)=>{
    return(
    <>
    <tbody>
        {
            data.map((intern)=>{
                return <tr key={intern.id}>
                    <td>{intern.Name}</td>
                    <td>{intern.Track}</td>
                    <td>{intern.Mentor}</td>
                    <td>
                        <Add onClick={()=>onEditClick(intern)}>EDIT</Add>
                        <Add onClick={()=>{onDeleteClick(intern)}}>DELETE</Add>
                    </td>
                </tr>
            })
        }
    </tbody>
    </>
    );
}
export default TableBody