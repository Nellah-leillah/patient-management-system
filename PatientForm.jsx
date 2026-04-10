import {useState,useEffect} from "react";
import axios from "axios";

export default function PatientForm({selected,refresh}){

const [form,setForm] = useState({
name:"",
age:"",
gender:"",
disease:""
});

useEffect(()=>{
if(selected){
setForm(selected);
}
},[selected]);

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value});
};

const handleSubmit = async(e)=>{
e.preventDefault();

if(!form.name){
alert("Name is required");
return;
}

try{

if(form._id){
await axios.put(`http://localhost:5000/api/patients/${form._id}`,form);
}
else{
await axios.post("http://localhost:5000/api/patients",form);
}

setForm({name:"",age:"",gender:"",disease:""});
refresh();

}
catch(err){
console.log(err);
alert("Something went wrong");
}

};

return(

<div className="card p-3 mt-4 shadow">

<h4 className="text-center mb-3">Patient Registration</h4>

<form onSubmit={handleSubmit} className="row g-2">

<div className="col-md-3">
<input type="text" name="name" placeholder="Name"
value={form.name} onChange={handleChange}
className="form-control"/>
</div>

<div className="col-md-2">
<input type="number" name="age" placeholder="Age"
value={form.age} onChange={handleChange}
className="form-control"/>
</div>

<div className="col-md-2">
<select name="gender" value={form.gender}
onChange={handleChange} className="form-control">

<option value="">Gender</option>
<option value="Male">Male</option>
<option value="Female">Female</option>

</select>
</div>

<div className="col-md-3">
<input type="text" name="disease" placeholder="Disease"
value={form.disease} onChange={handleChange}
className="form-control"/>
</div>

<div className="col-md-2">
<button className={`btn w-100 ${form._id?"btn-warning":"btn-primary"}`}>
{form._id?"Update":"Add"}
</button>
</div>

</form>

</div>

);

}