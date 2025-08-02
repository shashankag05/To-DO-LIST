message=document.querySelector("#inpmessage")
usediv=document.querySelector("#divmessages")
function addelement(){

 if(localStorage.getItem("mylist")==null){
    arr=[message.value]
localStorage.setItem("mylist",JSON.stringify(arr))}
else{
    a=JSON.parse(localStorage.getItem("mylist"))
    a.push(message.value)
    localStorage.setItem("mylist",JSON.stringify(a))
message.value=""
showall()
}} 
function showall(){
   usediv.innerHTML=""
     if(localStorage.getItem("mylist")!=null){
    let e=JSON.parse(localStorage.getItem("mylist"))
    for( let i=0;i<e.length;i++){
 newdiv=document.createElement("div")
 newdiv.textContent=e[i]
 newdiv.className="form-check form-switch alert alert-success"
 closeb=document.createElement("button")
 closeb.textContent="x"
 closeb.className="btn btn-danger float-end btn-sm"
 checkb=document.createElement("input")
 checkb.type="checkbox"
 checkb.class="form-check-input float-start"
 checkb.id="myswitch"
 
 closeb.onclick=()=> {
    let a = JSON.parse(localStorage.getItem("mylist"));
    a.splice(i, 1); // remove message at index i
    localStorage.setItem("mylist", JSON.stringify(a));
    showall(); // refresh the DOM
};//newdiv.remove()
 newdiv.appendChild(closeb)
 newdiv.appendChild(checkb)
 usediv.appendChild(newdiv)

}}}

showall()