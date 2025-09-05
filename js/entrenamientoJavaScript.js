//alert(``)
//--------------------Ejercicios para resolver----------------------------------
function ejercicio10(){
    let num1, num2;
    num1=document.getElementById("ej10_num1").value;
    num2=document.getElementById("ej10_num2").value;

    let resta=parseFloat(num1)-parseFloat(num2);
    document.getElementById("resultado10").innerHTML=`La resta de ${num1} - ${num2} = ${resta}`;
}

function ejercicio11(){
    let num1, num2;
    num1=document.getElementById("ej11_num1").value;
    num2=document.getElementById("ej11_num2").value;

    let resta=parseFloat(num1)-parseFloat(num2);
    let multiplicacion=parseFloat(num1)*parseFloat(num2);
    document.getElementById("resultado11a").innerHTML=`La resta de ${num1} - ${num2} = ${resta}`;
    document.getElementById("resultado11b").innerHTML=`la multiplicacion de: ${num1} x ${num2} = ${multiplicacion}`
}

function ejercicio15(){
    let lado=document.getElementById("ej15_lado").value;

    //Math.pow(base, exponente) metodo de javascript para calcular potencia
    let area=Math.pow(parseFloat(lado), 2);
    let perimentro=parseFloat(lado)*4;
    document.getElementById("resultado15a").innerHTML=`El area del cuadrado es ${area} cm`;
     document.getElementById("resultado15b").innerHTML=`El perimetro del mismo cuadrado es ${perimentro} cm`;
}

function ejercicio16(){
    let nombre, apellido;
    nombre=document.getElementById("ej16_nombre").value;
    apellido=document.getElementById("ej16_apellido").value;
    document.getElementById("resultado16").innerHTML=`Hola, ${nombre} ${apellido}`;
}

function ejercicio17(){
    let num1, num2, num3;
    num1=document.getElementById("ej17_num1").value;
    num2=document.getElementById("ej17_num2").value;
    num3=document.getElementById("ej17_num3").value;

    let media=(parseInt(num1)+parseInt(num2)+parseInt(num3))/3;
    //variable.toFixed(3) metodo para redondear un numero y devolverlo segun la cadena de decimales especificada en este caso se asignaron 3
    document.getElementById("resultado17").innerHTML=`La media de los numeros ingresados es ${media.toFixed(2)}`;
}

function ejercicio18(){
    let combustible, distancia;
    combustible=document.getElementById("ej18_combustible").value;
    distancia=document.getElementById("ej18_distancia").value;

    let consumo=parseFloat(combustible)/parseFloat(distancia);
    document.getElementById("resultado18").innerHTML=`El consumo de combustible por kilometros de su vehiculo fue de ${consumo.toFixed(3)} L/Km`;
}
//-------------------------------------------------------------------------------