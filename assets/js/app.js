const cl=console.log;

let set=num=>{
	
	if(num<10){
	 return "0"+num;
	}
	else{
		return num;
	}
}
let digitalclockhandler=()=>{
	
	let d1 =new Date("15-mar-2026").getTime();
	let d2=Date.now();
	let diff = d1-d2;
	let days =Math.floor(diff/(1000*60*60*24));
	let hr=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
	let min =Math.floor((diff%(1000*60*60))/(1000*60));
	let sec=Math.floor((diff%(1000*60))/(1000));
    let result=`${set(days)}days:${set(hr)} hr: ${set(min)} min: ${set(sec)} sec`;
    setTimeout(digitalclockhandler,1000);

document.getElementById("digitalclock").innerHTML=result;	

cl(result);
}
digitalclockhandler();











