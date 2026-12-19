function cal() {
let a=document.getElementById('a')
   let d=document.getElementById('d')
   let c=document.getElementById('c')
                                                   if(document.getElementById('b1').checked){
                                                      d.value=parseFloat(a.value)+parseFloat(c.value)
                                                         }

                                                   if(document.getElementById('b2').checked){
                                                      d.value=parseFloat(a.value)-parseFloat(c.value)
                                                         }

                                                   if(document.getElementById('b3').checked){
                                                      d.value=parseFloat(a.value)*parseFloat(c.value)
                                                         }

                                                   if(document.getElementById('b4').checked){
                                                      d.value=parseFloat(a.value)/parseFloat(c.value)
                                                         }
}
function an() {
    let
    a=document.getElementById('a')
    let d=document.getElementById('d')
    let
    c=document.getElementById('c')

c.value="" 
a.value=""
d.value=""

let 
    B1=document.getElementById('b1')
    let B2=document.getElementById('b2')
    let
    B3=document.getElementById('b3')
    let
    B4=document.getElementById('b4')
    

B1.checked="" 
B2.checked=""
B3.checked=""
B4.checked=""
}
