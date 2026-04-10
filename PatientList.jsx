import {useState,useEffect} from "react";
import axios from "axios";

export default function PatientList({setSelected,refresh,refreshKey}){

const [patients,setPatients] = useState([]);

useEffect(()=>{
fetchPatients();
},[refreshKey]);

const fetchPatients = async()=>{
const res = await axios.get("http://localhost:5000/api/patients");
setPatients(res.data);
};

const deletePatient = async(id)=>{
if(window.confirm("Delete patient?")){
await axios.delete(`http://localhost:5000/api/patients/${id}`);
refresh();
}
};

return(

<div className="card mt-4 shadow">

<div className="card-header bg-dark text-white">
Patient List
</div>

<div className="table-responsive">

<table className="table table-bordered table-striped">

<thead className="table-dark">
<tr>
<th>Name</th>
<th>Age</th>
<th>Gender</th>
<th>Disease</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{patients.map(p=>(
<tr key={p._id}>

<td>{p.name}</td>
<td>{p.age}</td>
<td>{p.gender}</td>
<td>{p.disease}</td>

<td>

<button
className="btn btn-warning btn-sm me-2"
onClick={()=>setSelected(p)}
>
Edit
</button>

<button
className="btn btn-danger btn-sm"
onClick={()=>deletePatient(p._id)}
>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

);

}