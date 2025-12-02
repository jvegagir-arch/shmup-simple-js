	var P1Control = [];

	//Get input P1.
	onkeydown = onkeyup = function(e){
		e = e || event; // to deal with IE
		P1Control[e.keyCode] = e.type == 'keydown';
	}
	