(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"птица_atlas_1", frames: [[0,0,1740,1002],[1310,1175,63,50],[0,1004,1308,450],[1310,1004,169,169]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Крыло12x = function() {
	this.initialize(img.Крыло12x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1371,2374);


(lib.Ресурс22x = function() {
	this.initialize(ss["птица_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Ресурс32x = function() {
	this.initialize(ss["птица_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Ресурс33x = function() {
	this.initialize(ss["птица_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Ресурс43x = function() {
	this.initialize(ss["птица_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Тело2x = function() {
	this.initialize(img.Тело2x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2812,1365);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Символ3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Ресурс32x();
	this.instance.setTransform(0,0,0.5587,0.588);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ3, new cjs.Rectangle(0,0,35.2,29.4), null);


(lib.Символ2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Крыло12x();
	this.instance.setTransform(0,185.45,0.1584,0.1219,-58.6391);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ2, new cjs.Rectangle(0,0,360.3,336.1), null);


(lib.Символ1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Ресурс43x();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ1, new cjs.Rectangle(0,0,169,169), null);


(lib.колесо = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ1();
	this.instance.setTransform(84.5,84.5,1,1,0,0,0,84.5,84.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({rotation:6,x:84.45,y:84.55},0).wait(1).to({rotation:12,x:84.5,y:84.5},0).wait(1).to({rotation:18,x:84.45},0).wait(1).to({rotation:24,x:84.5},0).wait(1).to({rotation:30,y:84.55},0).wait(1).to({rotation:36,y:84.5},0).wait(1).to({rotation:42,x:84.45,y:84.55},0).wait(1).to({rotation:48,x:84.5},0).wait(1).to({rotation:54,x:84.45,y:84.5},0).wait(1).to({rotation:60,y:84.55},0).wait(1).to({rotation:66,y:84.5},0).wait(1).to({rotation:72,x:84.5},0).wait(1).to({rotation:78,x:84.45},0).wait(1).to({rotation:84,x:84.5,y:84.55},0).wait(1).to({rotation:90,y:84.5},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34.8,-34.8,238.7,238.7);


(lib.Машина = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.колесо();
	this.instance.setTransform(197.2,387.55,1,1,0,0,0,84.5,84.5);

	this.instance_1 = new lib.колесо();
	this.instance_1.setTransform(610.35,387.55,1,1,0,0,0,84.5,84.5);

	this.instance_2 = new lib.колесо();
	this.instance_2.setTransform(917.5,351.55,1.5292,1.4263,0,0,0,84.7,84.5);

	this.instance_3 = new lib.колесо();
	this.instance_3.setTransform(1212.8,387.55,1,1,0,0,0,84.5,84.5);

	this.instance_4 = new lib.Ресурс33x();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Машина, new cjs.Rectangle(0,0,1308,472.1), null);


(lib.Крыло_правое = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ2();
	this.instance.setTransform(196.1,168.1,1,1,0,0,0,180.1,168.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regY:168,scaleX:1.007,scaleY:0.8978,rotation:-1.0567,x:194.3,y:157.75},0).wait(1).to({scaleX:1.014,scaleY:0.7955,rotation:-2.1134,x:192.6,y:147.45},0).wait(1).to({scaleX:1.0209,scaleY:0.6933,rotation:-3.1701,x:190.85,y:137.25},0).wait(1).to({scaleX:1.0279,scaleY:0.5911,rotation:-4.2267,x:189.1,y:127},0).wait(1).to({scaleX:1.0348,scaleY:0.4888,rotation:-5.2834,x:187.4,y:116.75},0).wait(1).to({scaleX:1.0418,scaleY:0.3866,rotation:-6.3401,x:185.6,y:106.55},0).wait(1).to({scaleX:1.0488,scaleY:0.2844,rotation:-7.3968,x:183.85,y:96.25},0).wait(1).to({scaleX:1.0557,scaleY:0.1821,rotation:-8.4535,x:182.1,y:86.05},0).wait(1).to({scaleX:1.0627,scaleY:0.0799,rotation:-9.5102,x:180.35,y:75.85},0).wait(1).to({scaleX:1.0697,scaleY:0.0224,rotation:0,skewX:169.4332,skewY:-10.5673,x:178.65,y:65.5},0).wait(1).to({scaleX:1.0766,scaleY:0.1246,skewX:168.3765,skewY:-11.624,x:176.85,y:55.35},0).wait(1).to({scaleX:1.0836,scaleY:0.2268,skewX:167.3198,skewY:-12.6807,x:175.15,y:45.05},0).wait(1).to({scaleX:1.0906,scaleY:0.3291,skewX:166.2631,skewY:-13.7375,x:173.4,y:34.8},0).wait(1).to({scaleX:1.0975,scaleY:0.4313,skewX:165.2064,skewY:-14.7942,x:171.6,y:24.6},0).wait(1).to({scaleX:1.1045,scaleY:0.5335,skewX:164.1497,skewY:-15.8509,x:169.8,y:14.3},0).wait(1).to({scaleX:1.1115,scaleY:0.6358,skewX:163.0931,skewY:-16.9076,x:168.05,y:4.1},0).wait(1).to({scaleX:1.1184,scaleY:0.738,skewX:162.0364,skewY:-17.9644,x:166.3,y:-6.15},0).wait(1).to({scaleX:1.1254,scaleY:0.8402,skewX:160.9797,skewY:-19.0211,x:164.6,y:-16.4},0).wait(1).to({scaleX:1.1324,scaleY:0.9425,skewX:159.923,skewY:-20.0778,x:162.85,y:-26.6},0).wait(1).to({scaleX:1.1393,scaleY:1.0447,skewX:158.8663,skewY:-21.1345,x:161.1,y:-36.9},0).wait(1).to({scaleY:0.9308,skewX:160.0438,skewY:-19.9571,x:163.05,y:-25.5},0).wait(1).to({scaleY:0.8169,skewX:161.2213,skewY:-18.7796,x:164.95,y:-14.1},0).wait(1).to({scaleY:0.7031,skewX:162.3988,skewY:-17.6021,x:166.95,y:-2.75},0).wait(1).to({scaleY:0.5892,skewX:163.5763,skewY:-16.4246,x:168.85,y:8.65},0).wait(1).to({scaleY:0.4753,skewX:164.7538,skewY:-15.2471,x:170.85,y:20.05},0).wait(1).to({scaleY:0.3614,skewX:165.9313,skewY:-14.0696,x:172.8,y:31.4},0).wait(1).to({scaleX:1.1394,scaleY:0.2475,skewX:167.1088,skewY:-12.8921,x:174.75,y:42.75},0).wait(1).to({scaleX:1.1393,scaleY:0.1336,skewX:168.2863,skewY:-11.7146,x:176.65,y:54.2},0).wait(1).to({scaleY:0.0197,skewX:169.4638,skewY:-10.5371,x:178.65,y:65.6},0).wait(1).to({scaleY:0.0942,rotation:-9.3587,skewX:0,skewY:0,x:180.55,y:76.95},0).wait(1).to({scaleY:0.208,rotation:-8.1812,x:182.5,y:88.35},0).wait(1).to({scaleY:0.3219,rotation:-7.0038,x:184.45,y:99.75},0).wait(1).to({scaleX:1.1394,scaleY:0.4358,rotation:-5.8263,x:186.45,y:111.1},0).wait(1).to({scaleX:1.1393,scaleY:0.5497,rotation:-4.6488,x:188.35,y:122.5},0).wait(1).to({scaleY:0.6636,rotation:-3.4713,x:190.25,y:133.85},0).wait(1).to({scaleX:1.1394,scaleY:0.7775,rotation:-2.2938,x:192.3,y:145.25},0).wait(1).to({scaleX:1.1393,scaleY:0.8914,rotation:-1.1163,x:194.15,y:156.6},0).wait(1).to({scaleY:1.0053,rotation:0.0612,x:196.1,y:168.1},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-36.7,-228.3,438.2,565.5);


(lib.Вертушка = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ3();
	this.instance.setTransform(19.9,17.1,1,1,0,0,0,19.9,17.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:17.6,regY:14.7,rotation:2.8364,x:17.7,y:14.6},0).wait(1).to({rotation:5.6728,x:17.8,y:14.55},0).wait(1).to({rotation:8.5093,x:17.9,y:14.4},0).wait(1).to({rotation:11.3457,x:18.05,y:14.3},0).wait(1).to({rotation:14.1821,x:18.2,y:14.2},0).wait(1).to({rotation:17.0185,x:18.4,y:14.15},0).wait(1).to({rotation:19.8549,x:18.5},0).wait(1).to({rotation:22.6914,x:18.7,y:14},0).wait(1).to({rotation:25.5278,x:18.8,y:13.95},0).wait(1).to({rotation:28.3642,x:18.95,y:13.9},0).wait(1).to({rotation:31.2006,x:19.15,y:13.85},0).wait(1).to({rotation:34.0371,x:19.3},0).wait(1).to({rotation:36.8735,x:19.5,y:13.8},0).wait(1).to({rotation:39.7099,x:19.6},0).wait(1).to({rotation:42.5463,x:19.75},0).wait(1).to({rotation:45.3827,x:19.95},0).wait(1).to({rotation:48.2192,x:20.15},0).wait(1).to({rotation:51.0556,x:20.25,y:13.85},0).wait(1).to({rotation:53.892,x:20.35,y:13.8},0).wait(1).to({rotation:56.7284,x:20.55,y:13.85},0).wait(1).to({rotation:59.5648,x:20.75,y:13.9},0).wait(1).to({rotation:62.4013,x:20.85,y:13.95},0).wait(1).to({rotation:65.2377,x:21,y:14},0).wait(1).to({rotation:68.0741,x:21.15,y:14.1},0).wait(1).to({rotation:70.9105,x:21.35,y:14.15},0).wait(1).to({rotation:73.7469,x:21.5,y:14.2},0).wait(1).to({rotation:76.5834,x:21.65,y:14.25},0).wait(1).to({rotation:79.4198,x:21.8,y:14.4},0).wait(1).to({rotation:82.2562,x:21.9,y:14.5},0).wait(1).to({rotation:85.0926,x:22,y:14.6},0).wait(1).to({rotation:87.9291,x:22.15,y:14.7},0).wait(1).to({rotation:90.7655,x:22.25,y:14.8},0).wait(1).to({rotation:93.6019,x:22.4,y:14.95},0).wait(1).to({rotation:96.4383,x:22.5,y:15.05},0).wait(1).to({rotation:99.2747,x:22.55,y:15.15},0).wait(1).to({rotation:102.1112,x:22.65,y:15.25},0).wait(1).to({rotation:104.9476,x:22.75,y:15.4},0).wait(1).to({rotation:107.784,x:22.8,y:15.55},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.5,-9.1,46.4,46);


(lib.птица = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Крыло_правое();
	this.instance.setTransform(87.2,78.55,1.0035,1.0532,4.4578);

	this.instance_1 = new lib.Тело2x();
	this.instance_1.setTransform(0,180,0.1281,0.1411,-29.9924);

	this.instance_2 = new lib.Крыло_правое();
	this.instance_2.setTransform(307.2,239.25,1.0059,0.949,-2.8394,0,0,196.2,168.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.птица, new cjs.Rectangle(0,0,496,460.8), null);


(lib.Фон = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Вертушка();
	this.instance.setTransform(641.55,217.6,0.5141,0.6444,-20.0981,0,0,20.5,17.7);

	this.instance_1 = new lib.Вертушка();
	this.instance_1.setTransform(620.6,213.2,0.6702,0.7576,-65.0979,0,0,20.5,17.4);

	this.instance_2 = new lib.Вертушка();
	this.instance_2.setTransform(597.1,209.45,0.6702,0.7576,-146.5861,0,0,20.4,17.4);

	this.instance_3 = new lib.Вертушка();
	this.instance_3.setTransform(575.65,209.5,0.6702,0.7577,144.1867,0,0,20.6,17.4);

	this.instance_4 = new lib.Вертушка();
	this.instance_4.setTransform(169.05,234.65,0.6702,0.7577,144.1867,0,0,20.6,17.4);

	this.instance_5 = new lib.Вертушка();
	this.instance_5.setTransform(140.5,230.85,0.7386,0.6428,111.2372,0,0,20.6,17.6);

	this.instance_6 = new lib.Вертушка();
	this.instance_6.setTransform(109.5,227.85,0.7386,0.6428,51.2391,0,0,20.5,17.6);

	this.instance_7 = new lib.Вертушка();
	this.instance_7.setTransform(79.6,225.7,1,1,0,0,0,17.6,14.7);

	this.instance_8 = new lib.Ресурс22x();
	this.instance_8.setTransform(0,0,0.4082,0.405);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Фон, new cjs.Rectangle(0,0,710.3,405.8), null);


// stage content:
(lib.птица2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Воробей_1
	this.instance = new lib.птица();
	this.instance.setTransform(865.35,298.25,0.4566,0.3683,0,0,180,247.9,230.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:247.8,regY:230.9,scaleX:0.2381,scaleY:0.1886,x:492.35,y:192.1},24).to({regX:248.1,regY:230.5,scaleX:0.1455,scaleY:0.1185,skewX:150.0026,skewY:330.0039,x:362.75,y:134.65},13).to({regX:247.6,regY:230.6,scaleX:0.1149,scaleY:0.0953,skewX:281.8731,skewY:461.8816,x:352.85,y:130.35},3).to({regX:247.8,regY:231.2,scaleX:0.1176,scaleY:0.0974,skewX:368.0527,skewY:548.0628,x:332,y:121.15},3).to({regX:247.5,regY:231,scaleX:0.1672,scaleY:0.1348,skewX:361.3428,skewY:541.344,x:-41.15,y:-44.4},35).wait(1));

	// Воробей_2_по_направляющей
	this.instance_1 = new lib.птица();
	this.instance_1.setTransform(-113.45,221.1,0.1717,0.1436,0,0,0,247.8,230.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:231.2,guide:{path:[-113.4,221.1,-109.4,222.9,-103.7,223.6,-97.2,224.5,-85.3,224.7,-76.2,224.8,-71.6,223.5,-67.9,222.5,-63.5,219.9,-58.4,216.8,-55.9,215.2,-38.7,204.4,-17.3,198.8,2.2,193.7,24.4,193.2,27.6,193.2,37.4,193.2,45.6,193.2,50.5,192.9,78.9,191.6,114.2,178.8,128.2,173.8,138.6,168.7,143.9,166.1,150.6,162.4,152.1,161.5,162.4,155.6,173.3,149.4,180.5,145.6,190.5,140.4,199.2,136.9,202.1,135.8,213.6,131.7,222.5,128.6,227.8,126.1,244,118.6,251.5,107.7,254.7,102.9,258.1,93.9,260.7,86.5,262.2,82.8,264.7,76.6,267.4,72.3,274.5,61.2,288.7,53.1,298.5,47.6,315.9,41.6,325.9,38.2,332,36.5,341,34.1,348.6,33.3,353.6,32.9,362.2,32.9,371,32.9,379.9,32.8,388.6,32.8,392.9,33.3,397.2,33.9,402.4,35.4,405.3,36.2,411.7,38.4,449.8,51.4,487.9,64.4,496.3,67.3,500.2,68.5,507.2,70.7,512.8,71.8,521.9,73.7,533.5,74.4,540.2,74.7,554.4,74.8,564.8,74.9,570,74.5,574.5,74.1,578.5,73.4]}},78).wait(1));

	// Воробей_3
	this.instance_2 = new lib.птица();
	this.instance_2.setTransform(-73.5,51.85,0.1355,0.1078,0,0,0,247.3,230.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:250.9,regY:124,scaleX:0.1434,scaleY:0.1148,rotation:1.6666,x:-61.35,y:44.6},0).wait(1).to({scaleX:0.1513,scaleY:0.1218,rotation:3.3332,x:-49.7,y:48.75},0).wait(1).to({scaleX:0.1593,scaleY:0.1288,rotation:4.9999,x:-37.95,y:53.05},0).wait(1).to({scaleX:0.1672,scaleY:0.1357,rotation:6.6665,x:-26.2,y:57.25},0).wait(1).to({scaleX:0.1751,scaleY:0.1427,rotation:8.3331,x:-14.35,y:61.55},0).wait(1).to({scaleX:0.1831,scaleY:0.1497,rotation:9.9997,x:-2.5,y:65.85},0).wait(1).to({scaleX:0.191,scaleY:0.1566,rotation:11.6664,x:9.35,y:70.2},0).wait(1).to({scaleX:0.1989,scaleY:0.1636,rotation:13.333,x:21.25,y:74.55},0).wait(1).to({scaleX:0.2069,scaleY:0.1706,rotation:14.9996,x:33.3,y:78.95},0).wait(1).to({scaleX:0.2148,scaleY:0.1776,rotation:16.6662,x:45.3,y:83.3},0).wait(1).to({scaleX:0.2227,scaleY:0.1845,rotation:18.3328,x:57.25,y:87.75},0).wait(1).to({scaleX:0.2307,scaleY:0.1915,rotation:19.9995,x:69.35,y:92.2},0).wait(1).to({scaleX:0.2386,scaleY:0.1985,rotation:21.6661,x:81.4,y:96.65},0).wait(1).to({scaleX:0.2465,scaleY:0.2054,rotation:23.3327,x:93.55,y:101.2},0).wait(1).to({scaleX:0.2545,scaleY:0.2124,rotation:24.9993,x:105.65,y:105.75},0).wait(1).to({scaleX:0.2624,scaleY:0.2194,rotation:26.666,x:117.9,y:110.35},0).wait(1).to({scaleX:0.2703,scaleY:0.2264,rotation:28.3326,x:130.15,y:115},0).wait(1).to({scaleX:0.2783,scaleY:0.2333,rotation:29.9992,x:142.35,y:119.65},0).wait(1).to({scaleX:0.2862,scaleY:0.2403,rotation:27.3703,x:161.25,y:126.55},0).wait(1).to({scaleX:0.2941,scaleY:0.2473,rotation:24.7415,x:180,y:133.5},0).wait(1).to({scaleX:0.3021,scaleY:0.2542,rotation:22.1126,x:198.8,y:140.45},0).wait(1).to({scaleX:0.31,scaleY:0.2612,rotation:19.4838,x:217.4,y:147.4},0).wait(1).to({scaleX:0.3179,scaleY:0.2682,rotation:16.8549,x:235.95,y:154.35},0).wait(1).to({scaleX:0.3259,scaleY:0.2752,rotation:14.2261,x:254.4,y:161.4},0).wait(1).to({scaleX:0.3338,scaleY:0.2821,rotation:11.5972,x:272.8,y:168.45},0).wait(1).to({scaleX:0.3417,scaleY:0.2891,rotation:8.9684,x:291.1,y:175.55},0).wait(1).to({scaleX:0.3496,scaleY:0.2961,rotation:6.3395,x:309.35,y:182.75},0).wait(1).to({scaleX:0.3576,scaleY:0.303,rotation:7.1487,x:329.35,y:190.2},0).wait(1).to({scaleX:0.3655,scaleY:0.31,rotation:7.9579,x:349.5,y:197.65},0).wait(1).to({scaleX:0.3734,scaleY:0.317,rotation:8.7671,x:369.6,y:205.2},0).wait(1).to({scaleX:0.3636,scaleY:0.3069,rotation:3.9393,x:378.2,y:199.9},0).wait(1).to({scaleX:0.3536,scaleY:0.2967,rotation:-0.8885,x:386.85,y:194.95},0).wait(1).to({scaleX:0.3437,scaleY:0.2866,rotation:-5.7163,x:395.8,y:190.15},0).wait(1).to({scaleX:0.3338,scaleY:0.2765,rotation:-10.5441,x:404.85,y:185.55},0).wait(1).to({scaleX:0.3239,scaleY:0.2664,rotation:-15.3719,x:414.15,y:181.2},0).wait(1).to({scaleX:0.314,scaleY:0.2563,rotation:-15.3257,x:425.95,y:176.35},0).wait(1).to({scaleX:0.3041,scaleY:0.2461,rotation:-15.2795,x:437.7,y:171.5},0).wait(1).to({scaleX:0.2942,scaleY:0.236,rotation:-15.2333,x:449.5,y:166.65},0).wait(1).to({scaleX:0.2843,scaleY:0.2259,rotation:-15.187,x:461.25,y:161.8},0).wait(1).to({scaleX:0.2744,scaleY:0.2158,rotation:-15.1408,x:472.95,y:156.95},0).wait(1).to({scaleX:0.2645,scaleY:0.2056,rotation:-15.0946,x:484.75,y:152.05},0).wait(1).to({scaleX:0.2546,scaleY:0.1955,rotation:-15.0484,x:496.5,y:147.2},0).wait(1).to({scaleX:0.2447,scaleY:0.1854,rotation:-15.0022,x:508.2,y:142.35},0).wait(1).to({rotation:-11.7136,x:520.65,y:144.05},0).wait(1).to({rotation:-8.4251,x:533.2,y:145.8},0).wait(1).to({rotation:-5.1365,x:545.65,y:147.6},0).wait(1).to({rotation:-1.848,x:558.2,y:149.45},0).wait(1).to({rotation:1.4406,x:570.7,y:151.4},0).wait(1).to({rotation:4.7292,x:583.2,y:153.35},0).wait(1).to({rotation:8.0177,x:595.65,y:155.4},0).wait(1).to({rotation:11.3063,x:608.15,y:157.6},0).wait(1).to({rotation:14.5948,x:620.6,y:159.75},0).wait(1).to({rotation:17.8834,x:633.05,y:162},0).wait(1).to({rotation:21.1719,x:645.45,y:164.3},0).wait(1).to({rotation:24.4605,x:657.9,y:166.65},0).wait(24));

	// Трактор
	this.instance_3 = new lib.Машина();
	this.instance_3.setTransform(-247.75,204.9,0.366,0.3649,0,0,0,649.8,236.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regX:666.1,regY:260.9,rotation:0.3453,x:-228.7,y:215.05},0).wait(1).to({rotation:0.6907,x:-215.7,y:216.2},0).wait(1).to({rotation:1.036,x:-202.6,y:217.3},0).wait(1).to({rotation:1.3814,x:-189.6,y:218.45},0).wait(1).to({rotation:1.7267,x:-176.55,y:219.55},0).wait(1).to({rotation:2.0721,x:-163.55,y:220.7},0).wait(1).to({rotation:2.4174,x:-150.5,y:221.85},0).wait(1).to({rotation:2.7628,x:-137.5,y:222.95},0).wait(1).to({rotation:3.1081,x:-124.45,y:224.05},0).wait(1).to({rotation:3.4535,x:-111.4,y:225.25},0).wait(1).to({rotation:3.7988,x:-98.35,y:226.35},0).wait(1).to({rotation:4.1442,x:-85.35,y:227.45},0).wait(1).to({rotation:4.4895,x:-72.25,y:228.6},0).wait(1).to({rotation:4.8349,x:-59.25,y:229.7},0).wait(1).to({rotation:5.1802,x:-46.2,y:230.8},0).wait(1).to({rotation:5.5256,x:-33.15,y:231.9},0).wait(1).to({rotation:5.8709,x:-20.15,y:233.1},0).wait(1).to({rotation:6.2163,x:-7.1,y:234.2},0).wait(1).to({rotation:6.5616,x:5.85,y:235.35},0).wait(1).to({rotation:6.9069,x:18.95,y:236.4},0).wait(1).to({rotation:7.2523,x:32,y:237.55},0).wait(1).to({rotation:7.5976,x:45,y:238.7},0).wait(1).to({rotation:7.943,x:58.05,y:239.85},0).wait(1).to({rotation:7.6935,x:68.65,y:242.95},0).wait(1).to({rotation:7.4441,x:79.2,y:246.05},0).wait(1).to({rotation:7.1946,x:89.85,y:249.1},0).wait(1).to({rotation:6.9452,x:100.45,y:252.25},0).wait(1).to({rotation:6.6957,x:111,y:255.3},0).wait(1).to({rotation:6.4462,x:121.6,y:258.4},0).wait(1).to({rotation:6.1968,x:132.15,y:261.5},0).wait(1).to({rotation:5.9473,x:144.65,y:262.95},0).wait(1).to({rotation:5.6979,x:157.15,y:264.4},0).wait(1).to({rotation:5.4484,x:169.6,y:265.8},0).wait(1).to({rotation:5.199,x:182.05,y:267.25},0).wait(1).to({rotation:4.9495,x:194.6,y:268.7},0).wait(1).to({rotation:4.7,x:207.05,y:270.1},0).wait(1).to({rotation:4.4506,x:219.55,y:271.5},0).wait(1).to({rotation:4.2011,x:232.05,y:272.95},0).wait(1).to({rotation:3.9517,x:244.5,y:274.4},0).wait(1).to({rotation:3.7022,x:256.9,y:275.8},0).wait(1).to({rotation:3.4527,x:269.4,y:277.25},0).wait(1).to({rotation:3.2033,x:281.95,y:278.65},0).wait(1).to({rotation:2.9538,x:294.4,y:280.1},0).wait(1).to({rotation:2.7044,x:306.85,y:281.5},0).wait(1).to({rotation:2.4549,x:319.3,y:282.9},0).wait(1).to({rotation:2.2055,x:331.85,y:284.4},0).wait(1).to({rotation:1.956,x:344.3,y:285.75},0).wait(1).to({rotation:1.7065,x:356.75,y:287.2},0).wait(1).to({rotation:1.4571,x:369.3,y:288.6},0).wait(1).to({rotation:1.0126,x:384.05},0).wait(1).to({rotation:0.5682,x:398.8,y:288.5},0).wait(1).to({rotation:0.1238,x:413.55,y:288.45},0).wait(1).to({rotation:-0.3207,x:428.35},0).wait(1).to({rotation:-0.7651,x:443.1,y:288.4},0).wait(1).to({rotation:-1.2095,x:457.9,y:288.35},0).wait(1).to({rotation:-1.654,x:472.7,y:288.25},0).wait(1).to({rotation:-2.0984,x:487.45,y:288.3},0).wait(1).to({rotation:-2.5428,x:502.2,y:288.2},0).wait(1).to({rotation:-2.9873,x:517,y:288.15},0).wait(1).to({x:532.5,y:287.15},0).wait(1).to({x:548.05,y:286.1},0).wait(1).to({x:563.55,y:285.1},0).wait(1).to({x:579.1,y:284.1},0).wait(1).to({x:594.6,y:283.1},0).wait(1).to({x:610.1,y:282.1},0).wait(1).to({x:625.65,y:281.1},0).wait(1).to({x:641.15,y:280.05},0).wait(1).to({x:656.7,y:279.05},0).wait(1).to({x:672.2,y:278.05},0).wait(1).to({x:687.75,y:277.05},0).wait(1).to({x:703.25,y:276.05},0).wait(1).to({x:718.75,y:275.05},0).wait(1).to({x:734.3,y:274.05},0).wait(1).to({x:749.8,y:273},0).wait(1).to({x:765.35,y:272},0).wait(1).to({x:780.85,y:271},0).wait(1).to({x:796.4,y:270},0).wait(1).to({x:811.9,y:269},0).wait(1));

	// Фон
	this.instance_4 = new lib.Фон();
	this.instance_4.setTransform(355.1,201.8,1,1,0,0,0,355.1,202.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:278.05},43).to({x:215.3},35).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-210.5,123.8,1260.5,281);
// library properties:
lib.properties = {
	id: 'CA74C67C9BB5064A9FB64E43CF03E1A9',
	width: 550,
	height: 400,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Крыло12x.png", id:"Крыло12x"},
		{src:"images/Тело2x.png", id:"Тело2x"},
		{src:"images/птица_atlas_1.png", id:"птица_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['CA74C67C9BB5064A9FB64E43CF03E1A9'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;