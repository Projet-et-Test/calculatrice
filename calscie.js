// JavaScript code
var b=false;
alert("a "+b);
	
function on(){
	alert("a "+b);
	var a=document.getElementById("a").value;
	a="0";
	b=true;
	alert("d "+b);
}
function off(){
	alert("a "+b);
	document.getElementById("a").value="";
	b=true;
	alert("d "+b);
}
