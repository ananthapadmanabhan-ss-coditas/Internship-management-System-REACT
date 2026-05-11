export type Track = "REACT" | "JAVA" | "ANGULAR" | "NODE JS" |"None" |"all"

export interface Intern {
  id:string;
  Name: string;
  Track: Track;
  Mentor: string
}

const getIntern = () => {
  const interns:Intern[] = JSON.parse(localStorage.getItem("interns") ?? "[]");
  return interns;
}

const addIntern = async (intern:Omit<Intern,"id">) => {
  const id=Math.random().toString();
  const updatedIntern={...intern,id}
  const interns = await getIntern();
  const added = [...interns, updatedIntern];
  localStorage.setItem("interns", JSON.stringify(added))
}

const updateIntern = async (intern: Intern) => {
  const interns= await getIntern();
  const internIndex= interns.findIndex(int=>int.id===intern.id)
  interns[internIndex]=intern;
  localStorage.setItem("interns", JSON.stringify(interns))
}

const deletedIntern=async (intern: Intern) => {
  const interns= await getIntern();
  const internIndex= interns.findIndex(int=>int.id===intern.id)
  interns.splice(internIndex,1)
  localStorage.setItem("interns", JSON.stringify(interns))
}

const filterService=async(track:Track)=>{
  const interns=await getIntern();
  if(track==="all"){
    return interns
  }
  return interns.filter((intern) => intern.Track === track);
}

export {
  deletedIntern,
  addIntern,
  getIntern,
  updateIntern,
  filterService
}