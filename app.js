// Sample data only — replace with your own outlet data.
const inventory=[
 {item:"Coffee beans (kg)",category:"Bar",stock:8,par:12},
 {item:"Milk (L)",category:"Bar",stock:20,par:30},
 {item:"Orange juice (L)",category:"Bar",stock:4,par:18},
 {item:"Burger buns (pack)",category:"Kitchen",stock:15,par:15},
 {item:"Chicken breast (kg)",category:"Kitchen",stock:6,par:20},
 {item:"Cooking oil (L)",category:"Kitchen",stock:25,par:20},
 {item:"Napkins (pack)",category:"Service",stock:3,par:10},
 {item:"Takeaway cups",category:"Service",stock:180,par:200},
 {item:"Sanitiser (bottle)",category:"Service",stock:9,par:6},
];
const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const schedule=[
 {name:"A. Manager",shifts:["Duty","Duty","Off","Duty","Duty","Duty","Off"]},
 {name:"B. Bartender",shifts:["Evening","Evening","Evening","Off","Evening","Evening","Off"]},
 {name:"C. Server",shifts:["Morning","Off","Morning","Morning","Evening","Evening","Morning"]},
 {name:"D. Kitchen",shifts:["Morning","Morning","Off","Morning","Morning","Morning","Off"]},
];
const statusOf=i=>i.stock<=i.par*0.35?"critical":i.stock<i.par?"low":"ok";
function renderInventory(){
 const q=document.querySelector("#search").value.toLowerCase();
 const cat=document.querySelector("#category").value;
 const rows=inventory.filter(i=>(!cat||i.category===cat)&&i.item.toLowerCase().includes(q));
 document.querySelector("#inventoryBody").innerHTML=rows.map(i=>{
  const s=statusOf(i);
  return `<tr><td>${i.item}</td><td>${i.category}</td><td>${i.stock}</td><td>${i.par}</td>
  <td><span class="badge ${s}">${s.toUpperCase()}</span></td><td>${Math.max(0,i.par-i.stock)}</td></tr>`;}).join("");
 document.querySelector("#totalItems").textContent=inventory.length;
 document.querySelector("#lowCount").textContent=inventory.filter(i=>statusOf(i)==="low").length;
 document.querySelector("#criticalCount").textContent=inventory.filter(i=>statusOf(i)==="critical").length;
}
function renderSchedule(){
 document.querySelector("#staffCount").textContent=schedule.length;
 let html=`<div class="schedule-grid"><div class="cell head">Staff</div>${days.map(d=>`<div class="cell head">${d}</div>`).join("")}`;
 for(const person of schedule){
  const count=person.shifts.filter(s=>s!=="Off").length;
  html+=`<div class="cell"><strong>${person.name}</strong><br>${count} shifts</div>`+
        person.shifts.map(s=>`<div class="cell">${s}</div>`).join("");
 }
 document.querySelector("#schedule").innerHTML=html+"</div>";
}
const cats=[...new Set(inventory.map(i=>i.category))];
document.querySelector("#category").innerHTML='<option value="">All categories</option>'+cats.map(c=>`<option>${c}</option>`).join("");
document.querySelector("#search").addEventListener("input",renderInventory);
document.querySelector("#category").addEventListener("change",renderInventory);
renderInventory();renderSchedule();

// Export the current reorder list (items below par) as a CSV file
// that can be opened in Excel/Sheets or sent straight to a supplier.
function exportReorderCSV(){
 const rows=[["Item","Category","Stock","Par","Status","Reorder"]];
 for(const i of inventory){
  const reorder=Math.max(0,i.par-i.stock);
  if(reorder>0) rows.push([i.item,i.category,i.stock,i.par,statusOf(i).toUpperCase(),reorder]);
 }
 const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");
 const blob=new Blob([csv],{type:"text/csv"});
 const a=document.createElement("a");
 a.href=URL.createObjectURL(blob);
 a.download="reorder-list.csv";
 a.click();
 URL.revokeObjectURL(a.href);
}
document.querySelector("#exportCsv").addEventListener("click",exportReorderCSV);
