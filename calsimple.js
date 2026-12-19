
function cal() {
var a=document.getElementById('a');
   var d=document.getElementById('d');
   var c=document.getElementById('c');
                                                   if(document.getElementById('b1').checked){
                                                      d.value=parseFloat(a.value)+parseFloat(c.value);
                                                         }

                                                   if(document.getElementById('b2').checked){
                                                      d.value=parseFloat(a.value)-parseFloat(c.value);
                                                         }

                                                   if(document.getElementById('b3').checked){
                                                      d.value=parseFloat(a.value)*parseFloat(c.value);
                                                         }

                                                   if(document.getElementById('b4').checked){
                                                      d.value=parseFloat(a.value)/parseFloat(c.value);
                                                         }
}
function an() {
    var 
    a=document.getElementById('a');
    var d=document.getElementById('d');
    var
    c=document.getElementById('c');

c.value=""; 
a.value="";
d.value="";

var 
    B1=document.getElementById('b1');
    var B2=document.getElementById('b2');
    var
    B3=document.getElementById('b3');
var
    B4=document.getElementById('b4');
    

B1.checked=""; 
B2.checked="";
B3.checked="";
B4.checked="";
}
