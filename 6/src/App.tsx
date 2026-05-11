import { useEffect, useState } from 'react';
import styles from './App.module.scss'
import Dashboard from './components/Dashboard/Dashboard';
import Header from './components/Header/Header';
import AddPopUp from './components/AddInternModal/AddInternModal';
import { filterService, getIntern, type Intern, type Track } from './services/Intern.service';
import EditPopUp from './components/EditInternModal/EditInternModal';
import DeletePopUp from './components/DeleteInternModal/DeleteInternModal';
import Filter from './components/Filter/Filter';
const App = () => {
  const [addPopUp, setaddPopUp] = useState(false);
  const [editPopUp, setEditPopUp] = useState(false);
  const [deletePopUp, setDeletePopUp]= useState(false);
  const [interns, setIntern] = useState<Intern[]>([]);
  const [selectedIntern,setSelectedIntern]=useState<Intern|undefined>(undefined)
  const getInternsData = () => {
    const data = getIntern();
    setIntern(data)
  }
  const handleAddSubmitEvent = () => {
    setaddPopUp(false);
    // setFilter(true);
    getInternsData();
  }
  const handleEditSubmitEvent=()=>{
    setEditPopUp(false);
    getInternsData();
  }
  const handleDeleteSubmitEvent=()=>{
    setDeletePopUp(false);
    getInternsData();
  }

  const handleAddIntern = () => {
    setaddPopUp(true)
  }
  const handleEditIntern = (intern:Intern) => {
    setSelectedIntern(intern)
    setEditPopUp(true)
  }
  const handleDeleteIntern=(intern:Intern)=>{
    setSelectedIntern(intern);
    setDeletePopUp(true)
  }
  const handleTrackSelect=async(track:Track)=>{
    const filter=await filterService(track)
    setIntern(filter)
  }

  useEffect(() => {
    getInternsData();
  },[]);

  return (
    <div className={styles.container}>
      <Header onAddClick={handleAddIntern}></Header>
      <div>
        <Filter onTrack={handleTrackSelect}></Filter>
        <Dashboard interns={interns} onEditClick={handleEditIntern} onDeleteClick={handleDeleteIntern}></Dashboard>
      </div>
      {addPopUp ? <AddPopUp onAddSubmit={handleAddSubmitEvent}></AddPopUp> : ""}
      {editPopUp ? <EditPopUp selected={selectedIntern!} onEditSubmit={handleEditSubmitEvent}></EditPopUp> : ""}
      {deletePopUp ? <DeletePopUp selected={selectedIntern!} onDeleteSubmit={handleDeleteSubmitEvent}></DeletePopUp> : ""}
    </div>
  );
}

export default App