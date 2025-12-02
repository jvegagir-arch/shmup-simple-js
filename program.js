	
	
	
	var gameResX=256*3;
	var gameResY=232*3;
	var scale = 2;
	
	var loaded=false;
	var date;
	var x=350;
	var y=220;
	var i=0;
	
	var cicles=0;
	
	function game(){
		
		//while(true){
			gameCanvas();
			sleep(1000);
		//}		
	}
	
	function gameCanvas(){
		
		var mycanvas2 = document.getElementById("mycanvas2");
		var mycontext2 = mycanvas2.getContext("2d");
		var rect=mycanvas2.getBoundingClientRect();
		mycontext2.imageSmoothingEnabled=false;
		var img = new Image();
		
		img.onload = function() {
			mycontext2.drawImage(img, 1280/2-gameResX/2, 720/2-gameResY/2,gameResX,gameResY);
			//Redraw
			gameCanvas();
		};
		img.src="galship.png"
		
		mycontext2.fillStyle="black";
		mycontext2.fillRect(0,0,1280,720);
		mycontext2.fillStyle="#01ff05";

		//do something!
		inputBufferP1();
		simpleShooting(mycontext2);
		
		//Screen Limits
		mycontext2.fillStyle="blue";
		mycontext2.fillRect(0,0,(1280/2-gameResX/2),gameResY+25);
		mycontext2.fillRect((1280/2-gameResX/2)+gameResX,0,(1280/2-gameResX/2),gameResY+25);
		
		systemLine(300,600, "SHMUP:"+x+","+y, mycontext2);
		systemLine(300,610, "Command:"+showBuffer, mycontext2);
		systemLine(300,630, "Date:"+(new Date()), mycontext2);
				
	}
	
	function systemLine(x,y,line,context){
				
		context.font = "11pt Courier New";
		context.fillStyle = "#4cea0d";
		context.fillText(line,x,y);
	
	}
	
	function sleep(milliseconds) {
	  var start = new Date().getTime();
	  for (var i = 0; i < 1e7; i++) {
		if ((new Date().getTime() - start) > milliseconds){
		  break;
		}
	  }
	}