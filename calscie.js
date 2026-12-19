var b=false;
function ecran(){return document.getElementById("a");}
function ajouter(t){var a=ecran();if(!b||a.value==="0"||a.value==="undefined")a.value="";a.value+=t;b=true;}
function on(){ecran().value="0";b=true;}
function off(){ecran().value="";b=false;}
function zero(){ajouter("0");}function un(){ajouter("1");}function deux(){ajouter("2");}
function trois(){ajouter("3");}function quatre(){ajouter("4");}function cinq(){ajouter("5");}
function six(){ajouter("6");}function sept(){ajouter("7");}function huit(){ajouter("8");}
function neuf(){ajouter("9");}function point(){ajouter(".");}
function plus(){ajouter("+");}function minus(){ajouter("-");}
function mul(){ajouter("*");}function div(){ajouter("/");}
function mud(){ajouter("%");}function brack1(){ajouter("(");}function brack2(){ajouter(")");}
function pi(){ajouter(Math.PI);}function puis(){ajouter("**2");}
function rac(){var a=ecran();a.value=Math.sqrt(eval(a.value));}
function sin(){var a=ecran();a.value=Math.sin(eval(a.value));}
function cos(){var a=ecran();a.value=Math.cos(eval(a.value));}
function tan(){var a=ecran();a.value=Math.tan(eval(a.value));}
function slice(){var a=ecran();a.value=a.value.slice(0,-1);}
function remove(){ecran().value="";}
