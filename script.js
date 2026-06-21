function reserveTable(){
    alert("Table Reservation Request Received!");
}

document.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

if(name==="" || email===""){
    alert("Please fill all required fields.");
}
else{
    alert("Message Sent Successfully!");
    document.getElementById("contactForm").reset();
}

});