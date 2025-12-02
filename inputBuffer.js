function flushBufferP1(){
	bufferP1=["*","*","*","*","*","*","*","*","*"];
}

function moveBuffer(){
	for(i=0; i<9; i++){
		bufferP1[i]=bufferP1[i+1];
	}
}

function inputBufferP1(){

	moveBuffer();
	var command ="";
	
	
	if(P1Control[37]) {
		command+="b";
	}	
	if(P1Control[39]) {
		command+="f";
	}		
	if(P1Control[38]) {
		command+="u";
	}		
	if(P1Control[40]) {
		command+="d";
	}
	if(P1Control[65]) {
		command+="L";
	}
	if(P1Control[83]) {
		command+="M";
	}
	if(P1Control[68]) {
		command+="H";
	}
	
	if(!P1Blocked){
		bufferP1[9]=command;
	}
	if(command!=""){
		showBuffer.push(command);
	}
	
	if(showBuffer.length>20){
		showBuffer=[""];
	}
}

var bufferP1=["*","*","*","*","*","*","*","*","*"];
var showBuffer=[""];
var P1Blocked = false;

