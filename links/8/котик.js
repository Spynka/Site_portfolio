(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"котик_atlas_1", frames: [[0,0,553,608],[216,610,145,188],[57,780,51,92],[0,780,55,96],[148,780,37,77],[110,780,36,81],[0,610,214,168]]}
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



(lib.Ресурс124x = function() {
	this.initialize(ss["котик_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Ресурс4 = function() {
	this.initialize(ss["котик_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib._4299143 = function() {
	this.initialize(img._4299143);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,3400,2000);


(lib.ножкалеваязадняя = function() {
	this.initialize(ss["котик_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ножкалеваяпередняя_1 = function() {
	this.initialize(ss["котик_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ножкаправаязадняя = function() {
	this.initialize(ss["котик_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ножкаправаяпередняя2 = function() {
	this.initialize(ss["котик_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.тело = function() {
	this.initialize(ss["котик_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();
// helper functions:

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


(lib.Символ6 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Ресурс124x();
	this.instance.setTransform(-289.5,-326.35,1.047,1.0736);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ6, new cjs.Rectangle(-289.5,-326.3,579,652.7), null);


(lib.Символ5 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Ресурс4();
	this.instance.setTransform(-72.5,-94);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ5, new cjs.Rectangle(-72.5,-94,145,188), null);


(lib.Символ4 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ножкаправаязадняя();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ4, new cjs.Rectangle(0,0,37,77), null);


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
	this.instance = new lib.ножкалеваязадняя();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ3, new cjs.Rectangle(0,0,51,92), null);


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
	this.instance = new lib.ножкаправаяпередняя2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ2, new cjs.Rectangle(0,0,36,81), null);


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
	this.instance = new lib.ножкалеваяпередняя_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ1, new cjs.Rectangle(0,0,55,96), null);


(lib.ногапп = function(mode,startPosition,loop,reversed) {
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
	this.instance.setTransform(23.1,10.3,1,1,0,0,0,23.1,10.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:18,regY:40.5,rotation:6.8888,x:14.4,y:39.7},0).wait(1).to({rotation:13.7775,x:10.95,y:38.45},0).wait(1).to({rotation:20.6663,x:7.65,y:36.8},0).wait(1).to({rotation:27.555,x:4.55,y:34.75},0).wait(1).to({rotation:34.4438,x:1.8,y:32.35},0).wait(1).to({rotation:29.4438,x:3.8,y:34.1},0).wait(1).to({rotation:24.4438,x:5.95,y:35.7},0).wait(1).to({rotation:19.4438,x:8.15,y:37.1},0).wait(1).to({rotation:14.4437,x:10.6,y:38.3},0).wait(1).to({rotation:9.4437,x:13.1,y:39.25},0).wait(1).to({rotation:4.4437,x:15.65,y:40.05},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-35.9,-11.2,75.5,93.4);


(lib.ногапз = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Символ4();
	this.instance.setTransform(14.5,10.2,1,1,0,0,0,14.5,10.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:18.5,regY:38.5,rotation:-4.5478,x:20.75,y:38.1},0).wait(1).to({rotation:-9.0957,x:22.95,y:37.5},0).wait(1).to({rotation:-13.6435,x:25.15,y:36.7},0).wait(1).to({rotation:-18.1914,x:27.15,y:35.8},0).wait(1).to({rotation:-22.7392,x:29.15,y:34.7},0).wait(1).to({rotation:-17.5432,x:26.85,y:35.9},0).wait(1).to({rotation:-12.3471,x:24.5,y:36.95},0).wait(1).to({rotation:-7.1511,x:22,y:37.75},0).wait(1).to({rotation:-1.9551,x:19.5,y:38.3},0).wait(1).to({rotation:3.2409,x:16.8,y:38.7},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.7,-7.9,64.8,86.5);


(lib.ногалп = function(mode,startPosition,loop,reversed) {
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
	this.instance.setTransform(38.2,16.2,1,1,0,0,0,38.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:27.5,regY:48,rotation:-5.9998,x:30.9,y:48.95},0).wait(1).to({rotation:-11.9997,x:34.4,y:49.55},0).wait(1).to({rotation:-17.9995,x:37.9,y:49.75},0).wait(1).to({rotation:-23.9994,x:41.3,y:49.6},0).wait(1).to({rotation:-29.9992,x:44.8,y:49.1},0).wait(1).to({rotation:-24.9993,x:41.95,y:49.55},0).wait(1).to({rotation:-19.9995,x:39,y:49.75},0).wait(1).to({rotation:-14.9996,x:36.05,y:49.7},0).wait(1).to({rotation:-9.9997,x:33.25,y:49.35},0).wait(1).to({rotation:-4.9999,x:30.35,y:48.75},0).wait(1).to({rotation:0,x:27.5,y:48},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.3,-6.2,96,110.9);


(lib.ногалз = function(mode,startPosition,loop,reversed) {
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
	this.instance.setTransform(14.5,13.2,1,1,0,0,0,14.5,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:25.5,regY:46,rotation:2.9998,x:23.75,y:46.6},0).wait(1).to({rotation:5.9996,x:22,y:47},0).wait(1).to({rotation:8.9993,x:20.2,y:47.4},0).wait(1).to({rotation:11.9991,x:18.45,y:47.6},0).wait(1).to({rotation:14.9989,x:16.65,y:47.8},0).wait(1).to({rotation:10.7502,x:19.15,y:47.5},0).wait(1).to({rotation:6.5015,x:21.7,y:47.05},0).wait(1).to({rotation:2.2529,x:24.2,y:46.4},0).wait(1).to({rotation:-1.9958,x:26.65,y:45.55},0).wait(1).to({rotation:-6.2445,x:29,y:44.65},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-19.8,-3.9,79.2,102.7);


(lib.кот = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ногалз();
	this.instance.setTransform(175.5,161,1,1,0,0,0,25.5,46);

	this.instance_1 = new lib.ногалп();
	this.instance_1.setTransform(52.5,163,1,1,0,0,0,27.5,48);

	this.instance_2 = new lib.тело();

	this.instance_3 = new lib.ногапп();
	this.instance_3.setTransform(80,170.5,1,1,0,0,0,18,40.5);

	this.instance_4 = new lib.ногапз();
	this.instance_4.setTransform(143.5,168.5,1,1,0,0,0,18.5,38.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.кот, new cjs.Rectangle(0,0,214,211), null);


// stage content:
(lib.котик = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,39];
	// timeline functions:
	this.frame_0 = function() {
		playSound("IMG_0475АудиоИзвлечено_1mp3копия");
	}
	this.frame_39 = function() {
		this.movieClip_2.addEventListener("click", fl_ClickToGoToWebPage_5);
		
		function fl_ClickToGoToWebPage_5() {
			window.open("https://newdomcat.ru/", "_blank");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(39).call(this.frame_39).wait(101));

	// Слой_4
	this.movieClip_4 = new lib.кот();
	this.movieClip_4.name = "movieClip_4";
	this.movieClip_4.setTransform(283.65,230.4,1,1,0,0,180,107,105.5);
	this.movieClip_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.movieClip_4).wait(88).to({_off:false},0).wait(1).to({regY:109.8,x:291.5,y:234.95},0).wait(1).to({x:299.35,y:235.25},0).wait(1).to({x:307.2,y:235.55},0).wait(1).to({x:315.05,y:235.85},0).wait(1).to({x:322.95,y:236.15},0).wait(1).to({x:330.8,y:236.45},0).wait(1).to({x:338.65,y:236.75},0).wait(1).to({x:346.5,y:237.05},0).wait(1).to({x:354.35,y:237.35},0).wait(1).to({x:362.25,y:237.65},0).wait(1).to({x:370.1,y:237.9},0).wait(1).to({x:377.95,y:238.2},0).wait(1).to({x:385.8,y:238.5},0).wait(1).to({x:393.7,y:238.8},0).wait(1).to({x:401.55,y:239.1},0).wait(1).to({x:409.4,y:239.4},0).wait(1).to({x:417.25,y:239.7},0).wait(1).to({x:425.1,y:240},0).wait(1).to({x:433,y:240.3},0).wait(1).to({x:440.85,y:240.6},0).wait(1).to({x:448.7,y:240.85},0).wait(1).to({x:456.55,y:241.15},0).wait(1).to({x:464.45,y:241.45},0).wait(1).to({x:472.3,y:241.75},0).wait(1).to({x:480.15,y:242.05},0).wait(1).to({x:488,y:242.35},0).wait(1).to({x:495.85,y:242.65},0).wait(1).to({x:503.75,y:242.95},0).wait(1).to({x:511.6,y:243.25},0).wait(1).to({x:519.45,y:243.55},0).wait(1).to({x:527.3,y:243.8},0).wait(1).to({x:535.2,y:244.1},0).wait(1).to({x:543.05,y:244.4},0).wait(1).to({x:550.9,y:244.7},0).wait(1).to({x:558.75,y:245},0).wait(1).to({x:566.6,y:245.3},0).wait(1).to({x:574.5,y:245.6},0).wait(1).to({x:582.35,y:245.9},0).wait(1).to({x:590.2,y:246.2},0).wait(1).to({x:598.05,y:246.5},0).wait(1).to({x:605.95,y:246.75},0).wait(1).to({x:613.8,y:247.05},0).wait(1).to({x:621.65,y:247.35},0).wait(1).to({x:629.5,y:247.65},0).wait(1).to({x:637.35,y:247.95},0).wait(1).to({x:645.25,y:248.25},0).wait(1).to({x:653.1,y:248.55},0).wait(1).to({x:660.95,y:248.85},0).wait(1).to({x:668.8,y:249.15},0).wait(1).to({x:676.7,y:249.45},0).wait(2));

	// Слой_3
	this.movieClip_2 = new lib.Символ5();
	this.movieClip_2.name = "movieClip_2";
	this.movieClip_2.setTransform(286.5,259);

	this.movieClip_3 = new lib.Символ6();
	this.movieClip_3.name = "movieClip_3";
	this.movieClip_3.setTransform(252.5,344.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.movieClip_2}]},39).to({state:[{t:this.movieClip_3}]},38).to({state:[]},11).wait(52));

	// Слой_1
	this.movieClip_1 = new lib.кот();
	this.movieClip_1.name = "movieClip_1";
	this.movieClip_1.setTransform(665.75,241.85,1,1,0,0,0,107,105.5);

	this.timeline.addTween(cjs.Tween.get(this.movieClip_1).wait(1).to({regY:109.8,x:655.4,y:246.25},0).wait(1).to({x:645.05,y:246.35},0).wait(1).to({x:634.7,y:246.45},0).wait(1).to({x:624.35,y:246.55},0).wait(1).to({x:614,y:246.65},0).wait(1).to({x:603.65,y:246.75},0).wait(1).to({x:593.3,y:246.85},0).wait(1).to({x:583,y:246.95},0).wait(1).to({x:572.65,y:247.05},0).wait(1).to({x:562.3,y:247.15},0).wait(1).to({x:551.95,y:247.25},0).wait(1).to({x:541.6,y:247.35},0).wait(1).to({x:531.25,y:247.45},0).wait(1).to({x:520.9,y:247.55},0).wait(1).to({x:510.55,y:247.65},0).wait(1).to({x:500.25,y:247.75},0).wait(1).to({x:489.9,y:247.85},0).wait(1).to({x:479.55,y:247.95},0).wait(1).to({x:469.2,y:248.05},0).wait(1).to({x:458.85,y:248.15},0).wait(1).to({x:448.5,y:248.25},0).wait(1).to({x:438.15,y:248.35},0).wait(1).to({x:427.85,y:248.45},0).wait(1).to({x:417.5,y:248.55},0).wait(1).to({x:407.15,y:248.65},0).wait(1).to({x:396.8,y:248.75},0).wait(1).to({x:386.45,y:248.85},0).wait(1).to({x:376.1,y:248.95},0).wait(1).to({x:365.75,y:249.05},0).wait(1).to({x:355.4,y:249.15},0).wait(1).to({x:345.1,y:249.25},0).wait(1).to({x:334.75,y:249.35},0).wait(1).to({x:324.4,y:249.45},0).wait(1).to({x:314.05,y:249.55},0).wait(1).to({x:303.7,y:249.65},0).wait(1).to({x:293.35,y:249.75},0).wait(1).to({x:283,y:249.85},0).wait(1).to({x:272.7,y:250},0).to({_off:true},1).wait(101));

	// Слой_5
	this.instance = new lib._4299143();
	this.instance.setTransform(-486,-210,0.3047,0.3047);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(140));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-211,-10,994.7,680.8);
// library properties:
lib.properties = {
	id: 'E64B3A373F1FCF469480D59C85D82C49',
	width: 550,
	height: 400,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/_4299143.jpg", id:"_4299143"},
		{src:"images/котик_atlas_1.png", id:"котик_atlas_1"},
		{src:"sounds/IMG_0475АудиоИзвлечено_1mp3копия.mp3", id:"IMG_0475АудиоИзвлечено_1mp3копия"}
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
an.compositions['E64B3A373F1FCF469480D59C85D82C49'] = {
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