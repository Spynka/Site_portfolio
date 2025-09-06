(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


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



(lib.Ресурс1 = function() {
	this.initialize(img.Ресурс1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,6001,2001);


(lib.Ресурс102x = function() {
	this.initialize(img.Ресурс102x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,280,296);


(lib.Ресурс12x = function() {
	this.initialize(img.Ресурс12x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,281,296);


(lib.Ресурс22x = function() {
	this.initialize(img.Ресурс22x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,278,297);


(lib.Ресурс32x = function() {
	this.initialize(img.Ресурс32x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,233,284);


(lib.Ресурс42x = function() {
	this.initialize(img.Ресурс42x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,251,275);


(lib.Ресурс52x = function() {
	this.initialize(img.Ресурс52x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,263,298);


(lib.Ресурс62x = function() {
	this.initialize(img.Ресурс62x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,278,316);


(lib.Ресурс72x = function() {
	this.initialize(img.Ресурс72x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,317,320);


(lib.Ресурс82x = function() {
	this.initialize(img.Ресурс82x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,251,372);


(lib.Ресурс92x = function() {
	this.initialize(img.Ресурс92x);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,276,311);


(lib.Анимация2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Ресурс1();
	this.instance.setTransform(-900.1,-300.15,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-900.1,-300.1,1800.3000000000002,600.3);


// stage content:
(lib.Собачка = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_10
	this.instance = new lib.Ресурс102x();
	this.instance.setTransform(135,80);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(27).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).wait(3));

	// Слой_9
	this.instance_1 = new lib.Ресурс92x();
	this.instance_1.setTransform(137,33);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(24).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(3));

	// Слой_8
	this.instance_2 = new lib.Ресурс82x();
	this.instance_2.setTransform(150,3);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(21).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(6));

	// Слой_7
	this.instance_3 = new lib.Ресурс72x();
	this.instance_3.setTransform(117,4);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(18).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(9));

	// Слой_6
	this.instance_4 = new lib.Ресурс62x();
	this.instance_4.setTransform(136,18);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(12));

	// Слой_5
	this.instance_5 = new lib.Ресурс52x();
	this.instance_5.setTransform(144,37);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false,y:34},0).to({_off:true},3).wait(15));

	// Слой_4
	this.instance_6 = new lib.Ресурс42x();
	this.instance_6.setTransform(150,92);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(18));

	// Слой_3
	this.instance_7 = new lib.Ресурс32x();
	this.instance_7.setTransform(159,87);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(6).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(21));

	// Слой_2
	this.instance_8 = new lib.Ресурс22x();
	this.instance_8.setTransform(144,80);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(3).to({_off:false},0).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(24));

	// Слой_1
	this.instance_9 = new lib.Ресурс12x();
	this.instance_9.setTransform(135,79);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({_off:true},3).wait(27).to({_off:false},0).to({_off:true},3).wait(27));

	// Слой_11___копия
	this.instance_10 = new lib.Анимация2("synched",0);
	this.instance_10.setTransform(630.05,189.9,0.7,0.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({x:521.75},9).to({x:425.4,y:210.1},8).to({regX:0.1,regY:0.1,x:329.15,y:191.5},8).to({x:136.6},16).to({regX:0,regY:0,x:124.5,y:210.1},3).to({x:-80.1,y:189.9},15).wait(1));

	// Слой_11
	this.instance_11 = new lib.Анимация2("synched",0);
	this.instance_11.setTransform(630.05,189.9,0.7,0.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({x:-80.1},59).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-435.1,179.8,1695.1999999999998,240.39999999999998);
// library properties:
lib.properties = {
	id: 'E1DAA7A89FC3CB44ABA544C2A20B2158',
	width: 550,
	height: 400,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Ресурс1.png", id:"Ресурс1"},
		{src:"images/Ресурс102x.png", id:"Ресурс102x"},
		{src:"images/Ресурс12x.png", id:"Ресурс12x"},
		{src:"images/Ресурс22x.png", id:"Ресурс22x"},
		{src:"images/Ресурс32x.png", id:"Ресурс32x"},
		{src:"images/Ресурс42x.png", id:"Ресурс42x"},
		{src:"images/Ресурс52x.png", id:"Ресурс52x"},
		{src:"images/Ресурс62x.png", id:"Ресурс62x"},
		{src:"images/Ресурс72x.png", id:"Ресурс72x"},
		{src:"images/Ресурс82x.png", id:"Ресурс82x"},
		{src:"images/Ресурс92x.png", id:"Ресурс92x"}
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
an.compositions['E1DAA7A89FC3CB44ABA544C2A20B2158'] = {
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