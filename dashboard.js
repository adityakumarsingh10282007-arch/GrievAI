// Bar Chart

const ctx = document.getElementById("complaintChart");

if (ctx) {
new Chart(ctx,{
type:"bar",
data:{
labels:["Water","Road","Electricity","Sanitation","Others"],
datasets:[{
label:"Complaints",
data:[45,25,30,20,10],
backgroundColor:[
"#2563eb",
"#16a34a",
"#dc2626",
"#f59e0b",
"#7c3aed"
],
borderRadius:8
}]
},
options:{
responsive:true,
plugins:{
legend:{
display:false
}
},
scales:{
y:{
beginAtZero:true
}
}
}
});
}

// Chatbot Open / Close

function toggleChat(){

let box=document.getElementById("chatBox");

if(box.style.display=="block"){
box.style.display="none";
}
else{
box.style.display="block";
}

}

// AI Reply

function replyAI(){

let input=document.getElementById("userInput").value.toLowerCase();

let answer="Complaint received successfully.";

if(input.includes("water")){
answer="💧 Water Supply Issue detected.\nPriority : High\nRoot Cause : Pipeline Leakage";
}

else if(input.includes("road")){
answer="🛣 Road Damage detected.\nPriority : Medium\nMaintenance team will be assigned.";
}

else if(input.includes("electricity")){
answer="⚡ Electricity Complaint detected.\nPriority : High\nPower department notified.";
}

else if(input.includes("garbage")){
answer="🗑 Garbage Collection issue detected.\nSanitation department notified.";
}

document.getElementById("aiReply").innerHTML=answer;

}

// Notification

setTimeout(function(){

alert("🔔 3 New Complaints Received Today");

},3000);