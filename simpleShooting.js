
	var ship = new Image();
	ship.src = "galship.png";
	ship.onload = function() {};
	
	var shot = new Image();
	shot.src = "shot.png";
	shot.onload = function() {};
	
	var beam = new Image();
	beam.src = "beam.png";
	beam.onload = function() {};
	
	var bulletsX = [];
	var bulletsY = [];
	var bulletsCounter=0;
	
	var spreadX = [];
	var spreadY = [];
	var spreadCounter=0;
	
	function simpleShooting(context){
		
		var speed = 2;
		
		//Process movement.
		if(bufferP1[8].includes("L")){
			shoot();
			speed = 1;
		}else if(bufferP1[8].includes("M")){
			spread();
		}
		if(bufferP1[8].includes("u")){
			y-=speed;
		}
		if(bufferP1[8].includes("d")){
			y+=speed;
		}
		if(bufferP1[8].includes("b")){
			x-=speed;
		}
		if(bufferP1[8].includes("f")){
			x+=speed;
		}
		
		context.drawImage(ship, x, y,ship.height*3,ship.width*3);
		moveBullets(context);
	}
	
	function moveBullets(context){
		var i=0;
		while(i<bulletsCounter){
			bulletsY[i]-=20;
			context.drawImage(beam, bulletsX[i]+10, bulletsY[i],beam.height*3,beam.width*3);
			i++;
		}
		
		i=0;
		while(i<spreadCounter){
			spreadY[i]-=20;
			context.drawImage(shot, spreadX[i]+25, spreadY[i],shot.height*3,shot.width*3);
			context.drawImage(shot, spreadX[i]+15, spreadY[i],shot.height*3,shot.width*3);
			context.drawImage(shot, spreadX[i], spreadY[i],shot.height*3,shot.width*3);
			context.drawImage(shot, spreadX[i]-15, spreadY[i],shot.height*3,shot.width*3);
			context.drawImage(shot, spreadX[i]-25, spreadY[i],shot.height*3,shot.width*3);
			i++;
		}
		
	}
	
	function shoot(){			
		bulletsX[bulletsCounter]=x+12;
		bulletsY[bulletsCounter]=y+3;
		bulletsCounter++;
	}
	
	function spread(){	
		spreadX[spreadCounter]=x+12;
		spreadY[spreadCounter]=y+3;
		spreadCounter++;
	}

	
	