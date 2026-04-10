import {useEffect} from "react";
import axios from "axios";
import Chart from "chart.js/auto";

export default function PatientChart({refresh}){

useEffect(()=>{

loadChart();

},[refresh]);

const loadChart = async()=>{

const res = await axios.get("http://localhost:5000/api/patients");

const patients = res.data;

const diseases = {};

patients.forEach(p=>{
diseases[p.disease] = (diseases[p.disease] || 0) + 1;
});

const ctx = document.getElementById("chart");

new Chart(ctx,{
type:"bar",
data:{
labels:Object.keys(diseases),
datasets:[{
label:"Disease Count",
data:Object.values(diseases)
}]
}
});

};

return(

<div className="card mt-4 p-3 shadow">

<h5 className="text-center">Patient Disease Chart</h5>

<canvas id="chart"></canvas>

</div>

);

}