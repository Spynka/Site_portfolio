(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"Кости_atlas_1", frames: [[127,64,46,33],[108,198,28,33],[59,123,24,91],[32,123,25,93],[94,0,59,62],[20,218,15,19],[94,64,31,98],[0,123,30,93],[155,0,27,54],[85,198,21,53],[147,99,22,63],[147,164,25,52],[59,216,24,25],[85,164,60,32],[0,0,92,121],[0,218,18,20]]}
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



(lib.ботиноклевый = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ботинокправый = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.голеньлевойноги = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.голеньправойноги = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.голова_1 = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.комната3 = function() {
	this.initialize(img.комната3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,4772,2663);


(lib.кулакправойруки = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ляшкалевойноги = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ляшкаправойноги = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.плечолевойруки = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.плечоправойруки = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.предплечьелевойруки = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.предплечье = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.рукалевойруки = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.таз = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.тело = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.шея = function() {
	this.initialize(ss["Кости_atlas_1"]);
	this.gotoAndStop(15);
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


(lib.таз_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.таз();
	this.instance.setTransform(0,0,1,1.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.таз_1, new cjs.Rectangle(0,0,60,48), null);


(lib.рюкзакитело = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.тело();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.рюкзакитело, new cjs.Rectangle(0,0,92,121), null);


(lib.рукалевойруки_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.рукалевойруки();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.рукалевойруки_1, new cjs.Rectangle(0,0,24,25), null);


(lib.ляшкаправойноги_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ляшкаправойноги();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ляшкаправойноги_1, new cjs.Rectangle(0,0,30,93), null);


(lib.ботиноклевойноги = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ботиноклевый();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ботиноклевойноги, new cjs.Rectangle(0,0,46,33), null);


(lib.Шея = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.шея();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Шея, new cjs.Rectangle(0,0,18,20), null);


(lib.Символ62 = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ahli6IgHBBQgBAGgBAHQgCARgBAOQgCAOgBALQgBALgBAJQgBAGAAAFQgEAvgLBSQgCAWAAAGQABAQAEAGQAFAIAKAIQAMAKAGABQAIABA2ABQA2AAAMgBQAWgCAYgEQAigHAGgHQALgMAEgIQABgCAAgBQAGgOgCgRQAAgGgEgMQgFgVgOglQgSg0gFgQQgCgFAAgBQgCgGgCgIQgEgLgFgOQgDgIgDgJQgDgIgDgGQgKgagHgJIgUgcIgUAcIgVgoIgtgCIgOAtgAhrB5QBUAjBXgWQATgGASgG");
	this.shape.setTransform(13.675,18.6833);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FEFEFE").s().p("AgkC7Qg2gBgIgBQgGgBgMgKQgKgIgFgIQgEgGgBgQIACgcQALhSAEgvIABgLIACgUIADgZIADgfIACgNIAHhBIAbAuIAOgtIAtACIAVAoIAUgcIAUAcQAHAJAKAaIAGAOIAGARIAJAZIAEAOIACAGIAXBEQAOAlAFAVQAEAMAAAGQACARgGAOIgBADQgEAIgLAMQgGAHgiAHQgYAEgWACIgiABIggAAgAgCCOQAeAAAhgIIABAAIABAAIABAAIAlgMIglAMIgBAAIgBAAIgBAAQghAIgeAAIgBAAIAAAAQg0AAgygUIAAAAIgCgBIACABIAAAAQAyAUA0AAIAAAAIABAAg");
	this.shape_1.setTransform(13.675,18.6833);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ62, new cjs.Rectangle(-1,-1,29.4,39.4), null);


(lib.Символ61 = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ag4h5IAADlIAkARIAzAGIAXgKIADj7g");
	this.shape.setTransform(5.725,13.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FEFEFE").s().p("AgUB9IgkgRIAAjkIBxgKIgDD7IgXAKg");
	this.shape_1.setTransform(5.725,13.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ61, new cjs.Rectangle(-1,-1,13.5,28.2), null);


(lib.Символ53 = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AjvAxQA2gsA9gmQA1giAzgjQACgCACgBQAdgVAfgSQATALAPAPQAZAbAVAbQAdgOAfgNQARgHAMgKQAJAgAHAeQAQBFgCBGQgBAVgNAIQgEACgGACQhMARhRACQgqABgogBQg3gCg3gFQg9ABgpgmQgGgGgCgKQgDgRAEgTgAi8BRQAFACAGADQBIAdBNgJQAEAAAEAAQBKAFBLgIQAfgEAggE");
	this.shape.setTransform(24.2968,14.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FDFDFD").s().p("AgUCRQg3gCg3gFQg9ABgpgmQgGgGgCgKQgDgRAEgTQA2gsA9gmQA1giAzgjIAEgDQAdgVAfgSQATALAPAPQAZAbAVAbQAdgOAfgNQARgHAMgKQAJAgAHAeQAQBFgCBGQgBAVgNAIIgKAEQhMARhRACIgqAAIgoAAgAhBBsQASAAATgCIAIAAIADAAIABABIADAAIAwABIAAAAIABAAQAqAAApgEIAFAAIADgBIACAAIA/gIIg/AIIgCAAIgDABIgFAAQgpAEgqAAIgBAAIAAAAIgwgBIgDAAIgBgBIgDAAIgIAAQgTACgSAAIAAAAIgCAAQgzAAgygTIAAAAIgEgBIgCgBIgCgBIgBAAIgLgFIALAFIABAAIACABIACABIAEABIAAAAQAyATAzAAIACAAIAAAAg");
	this.shape_1.setTransform(24.2968,14.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ53, new cjs.Rectangle(-1,-1,50.6,31.1), null);


(lib.Символ52 = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ag/h1IgHDNIA8AyIAzgOIAUgTIAKjrIhLgHg");
	this.shape.setTransform(7.05,13.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FDFDFD").s().p("AhGBYIAHjNIA7gUIBLAHIgKDrIgUATIgzAOg");
	this.shape_1.setTransform(7.05,13.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ52, new cjs.Rectangle(-1,-1,16.1,29.6), null);


(lib.Предплечьеправойруки = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.предплечье();
	this.instance.setTransform(0,-2,1,1.0692);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Предплечьеправойруки, new cjs.Rectangle(0,-2,25,55.6), null);


(lib.Предплечьелевойруки = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.предплечьелевойруки();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Предплечьелевойруки, new cjs.Rectangle(0,0,22,63), null);


(lib.Плечоправойруки = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.плечоправойруки();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Плечоправойруки, new cjs.Rectangle(0,0,21,53), null);


(lib.Плечолевойруки = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.плечолевойруки();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Плечолевойруки, new cjs.Rectangle(0,0,27,54), null);


(lib.Ляшкалевойноги = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ляшкалевойноги();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ляшкалевойноги, new cjs.Rectangle(0,0,31,98), null);


(lib.Кулакправойруки = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.кулакправойруки();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Кулакправойруки, new cjs.Rectangle(0,0,15,19), null);


(lib.Голова = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.голова_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Голова, new cjs.Rectangle(0,0,59,62), null);


(lib.Голеньправойноги = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.голеньправойноги();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Голеньправойноги, new cjs.Rectangle(0,0,25,93), null);


(lib.Голеньлевойноги = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.голеньлевойноги();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Голеньлевойноги, new cjs.Rectangle(0,0,24,91), null);


(lib.Ботинокправойноги = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ботинокправый();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ботинокправойноги, new cjs.Rectangle(0,0,28,33), null);


// stage content:
(lib.Кости_анимация_длявыгрузки = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Каркас_доставщика
	this.ikNode_30 = new lib.ботиноклевойноги();
	this.ikNode_30.name = "ikNode_30";
	this.ikNode_30.setTransform(101.55,384.65,0.9993,0.9993,0,0,0,12.8,25.4);

	this.ikNode_4 = new lib.Предплечьеправойруки();
	this.ikNode_4.name = "ikNode_4";
	this.ikNode_4.setTransform(33.25,142.6,0.9993,0.9993,0,0,0,10.5,46.4);

	this.ikNode_1 = new lib.Голова();
	this.ikNode_1.name = "ikNode_1";
	this.ikNode_1.setTransform(67.55,57.55,0.9997,0.9997,0,0,0,29.5,31);

	this.ikNode_2 = new lib.Шея();
	this.ikNode_2.name = "ikNode_2";
	this.ikNode_2.setTransform(67.05,88.55,0.9997,0.9997,0,0,0,9,10);

	this.ikNode_10 = new lib.рукалевойруки_1();
	this.ikNode_10.name = "ikNode_10";
	this.ikNode_10.setTransform(126.9,211.9,0.9987,0.9987,0,0,0,12.7,13.2);

	this.ikNode_12 = new lib.Плечоправойруки();
	this.ikNode_12.name = "ikNode_12";
	this.ikNode_12.setTransform(36.05,190.75,0.9997,0.9997,0,0,0,13,48.2);

	this.ikNode_14 = new lib.Кулакправойруки();
	this.ikNode_14.name = "ikNode_14";
	this.ikNode_14.setTransform(43.4,200.2,0.9995,0.9995,0,0,0,7.5,9.8);

	this.ikNode_24 = new lib.Голеньлевойноги();
	this.ikNode_24.name = "ikNode_24";
	this.ikNode_24.setTransform(99.55,353.3,0.999,0.999,0,0,0,13,76.3);

	this.ikNode_26 = new lib.Голеньправойноги();
	this.ikNode_26.name = "ikNode_26";
	this.ikNode_26.setTransform(51.85,363.5,0.9993,0.9993,0,0,0,11.2,86.4);

	this.ikNode_28 = new lib.Ботинокправойноги();
	this.ikNode_28.name = "ikNode_28";
	this.ikNode_28.setTransform(52.15,380.25,0.9996,0.9996,0,0,0,14.2,16.8);

	this.ikNode_16 = new lib.рюкзакитело();
	this.ikNode_16.name = "ikNode_16";
	this.ikNode_16.setTransform(71.7,179.65,0.9997,0.9997,0,0,0,56.6,91.1);

	this.ikNode_20 = new lib.ляшкаправойноги_1();
	this.ikNode_20.name = "ikNode_20";
	this.ikNode_20.setTransform(54.7,276.7,0.9981,0.9981,0,0,0,13.8,77);

	this.ikNode_6 = new lib.Предплечьелевойруки();
	this.ikNode_6.name = "ikNode_6";
	this.ikNode_6.setTransform(112.5,150.25,0.9992,0.9992,0,0,0,23.9,58.2);

	this.ikNode_8 = new lib.Плечолевойруки();
	this.ikNode_8.name = "ikNode_8";
	this.ikNode_8.setTransform(114.8,199.15,0.9984,0.9984,0,0,0,16.9,49.8);

	this.ikNode_18 = new lib.таз_1();
	this.ikNode_18.name = "ikNode_18";
	this.ikNode_18.setTransform(76.6,219.2,0.9986,0.9986,0,0,0,30.7,24.8);

	this.ikNode_22 = new lib.Ляшкалевойноги();
	this.ikNode_22.name = "ikNode_22";
	this.ikNode_22.setTransform(101.7,267.55,0.9994,0.9994,0,0,0,21.8,72.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.ikNode_22,p:{rotation:0,x:101.7,y:267.55,regX:21.8,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9986,scaleY:0.9986,rotation:0,x:76.6,y:219.2,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9984,scaleY:0.9984,rotation:0,x:114.8,y:199.15,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:0,x:112.5,y:150.25,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:0,x:54.7,y:276.7}},{t:this.ikNode_16,p:{regY:91.1,rotation:0,x:71.7,y:179.65,regX:56.6}},{t:this.ikNode_28,p:{rotation:0,x:52.15,y:380.25,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:0,x:51.85,y:363.5,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.3,rotation:0,x:99.55,y:353.3,regX:13}},{t:this.ikNode_14,p:{rotation:0,x:43.4,y:200.2,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9997,scaleY:0.9997,rotation:0,x:36.05,y:190.75,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.7,rotation:0,x:126.9,y:211.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10,rotation:0,x:67.05,y:88.55,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:0,x:67.55,y:57.55,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:0,x:33.25,y:142.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:0,x:101.55,y:384.65,regY:25.4}}]}).to({state:[{t:this.ikNode_22,p:{rotation:-2.0028,x:107.7,y:268.4,regX:21.8,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:0.5709,x:79.45,y:220.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:0.2837,x:119,y:201.05,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:0.2835,x:116.85,y:151.95,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:0.2838,x:58.2,y:278.4}},{t:this.ikNode_16,p:{regY:91,rotation:0.5702,x:76.25,y:180.95,regX:56.6}},{t:this.ikNode_28,p:{rotation:0.2834,x:55.4,y:381.65,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:0.2835,x:55.35,y:365.05,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-2.0028,x:108.65,y:354.35,regX:13}},{t:this.ikNode_14,p:{rotation:1.7164,x:45.55,y:201.4,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.7162,x:38.45,y:191.75,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:0.2836,x:131.2,y:213.7,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:0.2834,x:72.25,y:90.05,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:0.2834,x:72.8,y:58.9,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.7159,x:37.2,y:143.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-2.0032,x:111.75,y:385.35,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-4.0081,x:113.8,y:269.05,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1436,x:82.3,y:222.5,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:0.5701,x:123.25,y:202.9,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:0.5705,x:121.3,y:153.8,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:0.5703,x:62,y:280.15}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1431,x:80.85,y:182.55,regX:56.6}},{t:this.ikNode_28,p:{rotation:0.5703,x:58.8,y:383.1,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:0.5705,x:58.85,y:366.55,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-4.008,x:117.65,y:355,regX:13}},{t:this.ikNode_14,p:{rotation:3.4353,x:47.75,y:202.6,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:3.4348,x:40.85,y:192.8,regY:48.3,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:0.5708,x:135.35,y:215.65,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:0.5702,x:77.45,y:91.55,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:0.5702,x:78.15,y:60.35,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:3.435,x:41.15,y:144.7,regY:46.5,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-4.0079,x:121.7,y:385.85,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.0139,x:119.45,y:269.45,regX:21.8,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.7164,x:85.2,y:224.05,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:0.8574,x:127.45,y:204.8,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:0.8575,x:125.9,y:155.65,regX:24,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:0.8576,x:65.6,y:281.75}},{t:this.ikNode_16,p:{regY:91.2,rotation:1.7161,x:85.35,y:184.15,regX:56.5}},{t:this.ikNode_28,p:{rotation:0.8572,x:62.2,y:384.4,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:0.8575,x:62.35,y:367.95,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.0137,x:126.45,y:355.3,regX:13}},{t:this.ikNode_14,p:{rotation:5.1548,x:49.9,y:203.6,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:5.1548,x:43.35,y:193.55,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:0.8571,x:139.55,y:217.5,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:0.8571,x:82.65,y:93,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:0.8571,x:83.6,y:61.75,regX:29.6,scaleX:0.9996,scaleY:0.9996,regY:31}},{t:this.ikNode_4,p:{rotation:5.1547,x:45.25,y:145.7,regY:46.5,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-6.0131,x:131.65,y:385.9,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-8.0193,x:125.15,y:269.75,regX:21.8,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:2.2894,x:88,y:225.5,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1429,x:131.65,y:206.7,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1437,x:130.25,y:157.55,regX:24,regY:58.3}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1432,x:69.15,y:283.3}},{t:this.ikNode_16,p:{regY:91.1,rotation:2.2893,x:90.1,y:185.45,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1433,x:65.5,y:385.75,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.1436,x:66.05,y:369.35,scaleX:0.9993,scaleY:0.9993,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-8.0198,x:135.25,y:355.4,regX:13}},{t:this.ikNode_14,p:{rotation:6.8735,x:52.25,y:204.65,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:6.8733,x:45.85,y:194.4,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1434,x:143.75,y:219.4,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1432,x:87.8,y:94.4,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1431,x:89,y:63.35,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:6.873,x:49.2,y:146.5,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-8.0206,x:141.45,y:385.7,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-7.7322,x:128.4,y:274.45,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:0.8581,x:93.55,y:233.7,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:0,x:137.75,y:214.1,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:0.8575,x:135.5,y:165.05,regX:24,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1415,x:75.45,y:290.4}},{t:this.ikNode_16,p:{regY:91.2,rotation:2.5746,x:94.1,y:193.8,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.1424,x:71.4,y:394.05,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.1427,x:71.9,y:376.65,scaleX:0.9993,scaleY:0.9993,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-7.7319,x:137.75,y:358.85,regX:13}},{t:this.ikNode_14,p:{rotation:8.3049,x:55.55,y:213.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:8.3036,x:49.45,y:202.45,regY:48.3,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:0.1418,x:149.9,y:226.55,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1423,x:92.1,y:102.35,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1423,x:93.2,y:71.2,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:7.0149,x:54.1,y:154.45,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-4.0096,x:143,y:389.75,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-7.4436,x:131.4,y:279.25,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:-0.5683,x:99.1,y:241.9,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-1.1403,x:143.9,y:221.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:0.5705,x:140.45,y:172.6,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1406,x:81.75,y:297.4}},{t:this.ikNode_16,p:{regY:91,rotation:2.86,x:98.3,y:201.75,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1407,x:77.3,y:402.25,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.141,x:77.65,y:383.8,scaleX:0.9993,scaleY:0.9993,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-7.4432,x:140.3,y:362.45,regX:13.1}},{t:this.ikNode_14,p:{rotation:9.7354,x:58.95,y:221.3,scaleX:0.9994,scaleY:0.9994}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:9.7357,x:53,y:210.3,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-0.8545,x:156.05,y:233.65,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1405,x:96.35,y:110.35,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1405,x:97.45,y:79.05,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:7.1578,x:58.9,y:162.3,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:0,x:144.45,y:393.85,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-7.156,x:134.2,y:284.15,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:-1.9993,x:104.7,y:250,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-2.2854,x:149.95,y:229,regY:49.9,regX:16.9}},{t:this.ikNode_6,p:{rotation:0.2835,x:145.6,y:180.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1388,x:87.9,y:304.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.1455,x:102.4,y:210.1,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1389,x:83.05,y:410.35,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.1401,x:83.35,y:390.95,scaleX:0.9993,scaleY:0.9993,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-7.1564,x:142.35,y:366.15,regX:13}},{t:this.ikNode_14,p:{rotation:11.1667,x:62.25,y:229.6,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:11.1659,x:56.55,y:218.15,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-1.8562,x:162.3,y:240.8,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1388,x:100.65,y:118.35,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1388,x:101.7,y:86.9,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:7.2997,x:63.75,y:170.4,regY:46.5,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:4.0044,x:145.75,y:398.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.8679,x:136.85,y:289.25,regX:21.9,regY:72.3}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:-3.4308,x:110.25,y:258,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-3.4297,x:156.05,y:236.35,regY:49.9,regX:16.9}},{t:this.ikNode_6,p:{rotation:0,x:150.75,y:187.8,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1379,x:94.05,y:311.2}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.4294,x:106.55,y:218.3,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.138,x:88.75,y:418.4,scaleX:0.9996,scaleY:0.9996,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.1384,x:88.95,y:398,scaleX:0.9993,scaleY:0.9993,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.8681,x:144.4,y:369.9,regX:13}},{t:this.ikNode_14,p:{rotation:12.5987,x:65.65,y:237.85,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:12.5977,x:60.3,y:226.05,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:-2.8569,x:168.35,y:247.75,regY:13.1,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1379,x:104.95,y:126.35,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1379,x:106,y:94.75,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:7.4418,x:68.65,y:178.2,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:8.0144,x:146.8,y:402.35,regY:25.5}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.4319,x:142.9,y:295.15,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:-1.2907,x:115.4,y:260.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-5.5742,x:163.9,y:238.35,regY:49.8,regX:17}},{t:this.ikNode_6,p:{rotation:-0.42,x:157.25,y:190.35,regX:24,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1309,x:97.45,y:313.95}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.8526,x:112.1,y:220.8,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.2745,x:92.3,y:420.95,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.274,x:92.45,y:401.7,scaleX:0.9993,scaleY:0.9993,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.4319,x:149.95,y:377.25,regX:13}},{t:this.ikNode_14,p:{rotation:15.6032,x:68.5,y:240.3,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:15.6047,x:63.85,y:228.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-4.7161,x:176.4,y:249.35,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1309,x:110.6,y:128.9,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1309,x:111.55,y:97.4,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:7.84,x:74.7,y:181.15,regY:46.5,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:4.7292,x:153.1,y:409.15,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.9954,x:148.75,y:301.25,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:0.8432,x:120.65,y:263.6,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-7.7196,x:171.5,y:240.45,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-0.8409,x:163.55,y:192.95,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1248,x:100.75,y:316.6}},{t:this.ikNode_16,p:{regY:91,rotation:4.2761,x:117.55,y:223.1,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.411,x:95.45,y:423.65,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.4114,x:95.75,y:405.35,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.9953,x:155.35,y:384.65,regX:13}},{t:this.ikNode_14,p:{rotation:18.6076,x:71.5,y:242.65,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:18.6108,x:67.55,y:230.85,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-6.5733,x:184.3,y:250.8,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1248,x:116.25,y:131.55,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1248,x:117,y:100.05,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:8.2401,x:80.5,y:183.9,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:1.4429,x:159.15,y:416.15,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.5593,x:154.4,y:307.5,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:2.9836,x:125.85,y:266.55,regY:24.9,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-9.8633,x:179.2,y:242.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-1.2618,x:170.1,y:195.5,regX:24,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1178,x:103.95,y:319.2}},{t:this.ikNode_16,p:{regY:91.1,rotation:4.6998,x:123.2,y:225.7,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.5475,x:98.85,y:426.3,scaleX:0.9996,scaleY:0.9996,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.5479,x:99.15,y:408.85,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.559,x:160.6,y:392.25,regX:13.1}},{t:this.ikNode_14,p:{rotation:21.613,x:74.55,y:244.8,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:21.618,x:71.4,y:233.1,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:-8.4313,x:192.2,y:252.25,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1178,x:121.95,y:134.1,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1178,x:122.55,y:102.65,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:8.639,x:86.35,y:186.8,regY:46.5,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:-1.8377,x:165,y:423.35,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.1227,x:159.8,y:313.8,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:5.1229,x:131.15,y:269.2,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-12.0085,x:187,y:244.65,regY:49.9,regX:16.9}},{t:this.ikNode_6,p:{rotation:-1.6846,x:176.4,y:198.15,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1117,x:107.15,y:321.65}},{t:this.ikNode_16,p:{regY:91.1,rotation:5.1229,x:128.7,y:228.15,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.6849,x:102.1,y:428.65,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.6845,x:102.6,y:412.35,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.123,x:165.35,y:399.85,regX:13}},{t:this.ikNode_14,p:{rotation:24.6173,x:77.6,y:246.85,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:24.6243,x:75.1,y:235.2,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-10.2892,x:199.95,y:253.55,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1117,x:127.65,y:136.65,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1116,x:128.1,y:105.25,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:9.0393,x:92.35,y:189.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.1227,x:170.55,y:430.5,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.1288,x:159.75,y:314.1,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:5.129,x:131.1,y:269.55,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-17.2842,x:191.95,y:242.2,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-2.9517,x:177.25,y:197.8,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1178,x:107.25,y:322.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:5.129,x:128.7,y:228.4,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.691,x:102,y:429,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.6906,x:102.55,y:412.55,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.1291,x:165.45,y:400.05,regX:13}},{t:this.ikNode_14,p:{rotation:24.1628,x:75.45,y:246.25,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:24.1686,x:72.75,y:234.6,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-14.7637,x:205.35,y:249.75,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1178,x:127.65,y:137,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1178,x:128.05,y:105.65,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:11.5855,x:89.9,y:189.05,regY:46.4,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.1288,x:170.6,y:430.85,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.1349,x:159.75,y:314.4,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:5.1361,x:131.1,y:269.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-22.5599,x:196.9,y:239.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-4.2185,x:178.15,y:197.45,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1248,x:107.35,y:322.95}},{t:this.ikNode_16,p:{regY:91.1,rotation:5.1352,x:128.7,y:228.7,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.6971,x:101.9,y:429.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.6967,x:102.5,y:412.8,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.1353,x:165.55,y:400.35,regX:13.1}},{t:this.ikNode_14,p:{rotation:23.7081,x:73.25,y:245.55,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:23.7129,x:70.55,y:233.95,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-19.2351,x:210.45,y:245.5,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1239,x:127.6,y:137.3,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1239,x:128.05,y:106.05,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:14.1315,x:87.15,y:188.35,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.1349,x:170.55,y:431.2,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.1419,x:159.75,y:314.75,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:5.1422,x:131.05,y:270.2,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-27.8357,x:201.6,y:236.35,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-5.4856,x:178.95,y:197.15,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1309,x:107.35,y:323.6}},{t:this.ikNode_16,p:{regY:91.1,rotation:5.1413,x:128.75,y:229,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7041,x:101.7,y:429.7,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.7038,x:102.45,y:413,scaleX:0.9992,scaleY:0.9992,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.1423,x:165.65,y:400.65,regX:13.1}},{t:this.ikNode_14,p:{rotation:23.2533,x:71.25,y:244.75,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:23.2569,x:68.4,y:233.15,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-23.7101,x:215.15,y:240.7,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1309,x:127.65,y:137.55,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1309,x:128.1,y:106.4,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:16.6784,x:84.6,y:187.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.1419,x:170.55,y:431.55,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.148,x:159.7,y:315.05,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:5.1484,x:131.1,y:270.55,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-33.1125,x:206.1,y:232.85,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-6.7529,x:179.9,y:196.8,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1371,x:107.3,y:324.2}},{t:this.ikNode_16,p:{regY:91,rotation:5.1483,x:128.75,y:229.2,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7102,x:101.6,y:430.15,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.7099,x:102.35,y:413.2,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.1485,x:165.55,y:401,regX:13}},{t:this.ikNode_14,p:{rotation:22.7986,x:69.25,y:244,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:22.8,x:66.4,y:232.35,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.7,rotation:-28.1838,x:219.3,y:235.7,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.137,x:127.65,y:137.85,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.137,x:128.1,y:106.75,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:19.2243,x:82.15,y:186.85,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.1481,x:170.6,y:431.85,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.1543,x:159.75,y:315.35,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:5.1545,x:131.05,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-38.3864,x:210.05,y:228.85,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-8.0208,x:180.7,y:196.45,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1432,x:107.35,y:324.85}},{t:this.ikNode_16,p:{regY:91.1,rotation:5.1545,x:128.7,y:229.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7164,x:101.5,y:430.5,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.716,x:102.25,y:413.45,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.1547,x:165.55,y:401.25,regX:13}},{t:this.ikNode_14,p:{rotation:22.3441,x:67.45,y:243.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:22.3444,x:64.4,y:231.4,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-32.6583,x:223.1,y:230.45,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1432,x:127.65,y:138.15,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1431,x:128.15,y:107.15,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:21.7707,x:79.75,y:186.05,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.1543,x:170.6,y:432.25,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.3449,x:160,y:315.45,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.9629,x:131.25,y:271.1,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-42.5891,x:212.65,y:225.95,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-8.9745,x:181.55,y:196.05,regX:24,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1432,x:107.4,y:325.45}},{t:this.ikNode_16,p:{regY:91.2,rotation:4.9631,x:128.6,y:230.05,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.7164,x:101.85,y:430.65,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.716,x:102.5,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.3454,x:166.15,y:401.35,regX:13}},{t:this.ikNode_14,p:{rotation:22.1523,x:67.8,y:243.5,scaleX:0.9994,scaleY:0.9994}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:22.1525,x:64.75,y:231.85,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.7,rotation:-36.2868,x:226.1,y:226.9,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1432,x:127.6,y:138.45,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1431,x:128.15,y:107.4,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:21.5795,x:80,y:186.5,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.3449,x:171.3,y:432.25,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.5364,x:160.35,y:315.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.7722,x:131.4,y:271.55,regY:24.9,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-46.7918,x:215.2,y:222.9,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-9.9291,x:182.15,y:195.75,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1432,x:107.4,y:326.05}},{t:this.ikNode_16,p:{regY:91.1,rotation:4.7718,x:128.8,y:230.2,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7164,x:102.15,y:430.8,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.716,x:102.8,y:414.2,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.536,x:166.7,y:401.4,regX:13}},{t:this.ikNode_14,p:{rotation:21.9624,x:68.25,y:243.9,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:21.9619,x:65.15,y:232.35,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-39.916,x:229.05,y:222.95,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1432,x:127.6,y:138.7,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1431,x:128.15,y:107.65,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:21.3886,x:80.2,y:186.95,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.5365,x:172.05,y:432.3,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.7272,x:160.65,y:315.65,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.5816,x:131.4,y:271.7,regY:24.8,regX:30.6}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-50.9935,x:217.4,y:219.7,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-10.8845,x:182.9,y:195.4,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1432,x:107.4,y:326.65}},{t:this.ikNode_16,p:{regY:91.1,rotation:4.5813,x:128.75,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7164,x:102.5,y:431,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.716,x:103.1,y:414.6,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.727,x:167.25,y:401.5,regX:13}},{t:this.ikNode_14,p:{rotation:21.7712,x:68.65,y:244.4,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:21.7707,x:65.45,y:232.75,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-43.5451,x:231.65,y:218.9,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1432,x:127.55,y:138.95,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1431,x:128.15,y:107.95,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:21.1983,x:80.65,y:187.5,regY:46.4,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.7273,x:172.8,y:432.35,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.8213,x:160.85,y:316.3,regX:21.8,regY:72.3}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.4841,x:131.7,y:272.2,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-59.8745,x:221.7,y:213,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-12.9845,x:184.25,y:194.8,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1415,x:107.6,y:326.9}},{t:this.ikNode_16,p:{regY:91.1,rotation:4.484,x:128.85,y:231.15,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7146,x:102.7,y:431.5,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.7143,x:103.25,y:415.1,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-5.822,x:167.65,y:402,regX:13}},{t:this.ikNode_14,p:{rotation:21.0053,x:69.85,y:245.3,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:21.0057,x:66.5,y:233.75,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-51.1864,x:235.6,y:210.15,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1414,x:127.6,y:139.5,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1414,x:128.15,y:108.5,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:20.5287,x:81.1,y:188.15,regY:46.4,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.8214,x:173.1,y:432.85,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.9154,x:161.2,y:316.65,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.3866,x:131.85,y:272.65,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-68.7541,x:225.2,y:205.5,regY:49.9,regX:16.9}},{t:this.ikNode_6,p:{rotation:-15.0842,x:185.7,y:194.25,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1397,x:107.85,y:327.1}},{t:this.ikNode_16,p:{regY:91,rotation:4.3866,x:128.95,y:231.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7129,x:102.85,y:432.05,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.7125,x:103.4,y:415.6,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.3,rotation:-5.916,x:168,y:402.35,regX:13}},{t:this.ikNode_14,p:{rotation:20.2402,x:71,y:246.15,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:20.2405,x:67.5,y:234.7,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-58.8282,x:238.55,y:200.35,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1397,x:127.65,y:140.05,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1396,x:128.25,y:109.05,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:19.8591,x:81.45,y:188.8,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.9155,x:173.55,y:433.35,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.0086,x:161.4,y:317.2,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.2891,x:132,y:273.15,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-77.635,x:227.15,y:197.15,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-17.1856,x:187,y:193.7,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1379,x:108.1,y:327.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:4.2892,x:129.05,y:232.25,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7111,x:102.95,y:432.6,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.7108,x:103.65,y:416.1,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.0102,x:168.5,y:403,regX:13}},{t:this.ikNode_14,p:{rotation:19.4757,x:72.15,y:247,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:19.4752,x:68.5,y:235.6,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-66.4694,x:239.8,y:190.2,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1379,x:127.7,y:140.6,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1379,x:128.35,y:109.6,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:19.19,x:81.9,y:189.5,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-6.0079,x:174,y:433.8,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.1027,x:161.7,y:317.75,regX:21.9,regY:72.3}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.1917,x:132.25,y:273.65,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-86.5141,x:227.75,y:188.65,regY:49.8,regX:17}},{t:this.ikNode_6,p:{rotation:-19.2855,x:188.3,y:193.05,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1362,x:108.45,y:327.6}},{t:this.ikNode_16,p:{regY:91.2,rotation:4.1919,x:129.2,y:232.95,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7094,x:103.1,y:433,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.709,x:104,y:416.6,scaleX:0.9992,scaleY:0.9992,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.1044,x:168.9,y:403.5,regX:13}},{t:this.ikNode_14,p:{rotation:18.7102,x:73.3,y:247.85,scaleX:0.9994,scaleY:0.9994}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:18.7099,x:69.45,y:236.55,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-74.1117,x:239.2,y:179.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1361,x:127.75,y:141.15,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1361,x:128.4,y:110.15,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:18.5204,x:82.35,y:190.2,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-6.102,x:174.4,y:434.3,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.1961,x:161.95,y:318.2,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:4.0951,x:132.35,y:274.15,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-95.3885,x:226.9,y:180.85,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-21.3861,x:189.55,y:192.45,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1344,x:108.65,y:327.85}},{t:this.ikNode_16,p:{regY:91.1,rotation:4.0945,x:129.3,y:233.35,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7076,x:103.3,y:433.55,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.7073,x:104.15,y:417.1,scaleX:0.9992,scaleY:0.9992,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.1995,x:169.35,y:403.9,regX:13}},{t:this.ikNode_14,p:{rotation:17.9451,x:74.5,y:248.65,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:17.9457,x:70.45,y:237.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-81.7528,x:236.85,y:170.4,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1344,x:127.8,y:141.7,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1344,x:128.5,y:110.7,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:17.8509,x:82.9,y:190.85,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-6.1954,x:174.85,y:434.8,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.2893,x:162.2,y:318.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:3.9977,x:132.5,y:274.6,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-104.2695,x:224.95,y:173.8,regY:49.9,regX:16.9}},{t:this.ikNode_6,p:{rotation:-23.4864,x:190.85,y:191.85,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1327,x:108.9,y:328.1}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.9973,x:129.35,y:233.9,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.7059,x:103.4,y:434.05,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.7055,x:104.3,y:417.6,scaleX:0.9992,scaleY:0.9992,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.2928,x:169.65,y:404.4,regX:13}},{t:this.ikNode_14,p:{rotation:17.1798,x:75.6,y:249.4,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:17.18,x:71.5,y:238.5,regY:48.3,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-89.3942,x:233.1,y:162,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1326,x:127.85,y:142.25,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.1326,x:128.55,y:111.25,regX:29.6,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:17.1824,x:83.4,y:191.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-6.2895,x:175.25,y:435.3,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.4706,x:162.4,y:319.2,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:3.7967,x:132.55,y:275.2,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-103.6845,x:222.85,y:175.65,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-21.7585,x:189.85,y:193.25,regX:24,regY:58.3}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.1222,x:108.25,y:330.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.7966,x:129.1,y:234.6,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.6332,x:103.45,y:435.05,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.632,x:104.2,y:418.25,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.4725,x:170.15,y:404.95,regX:13}},{t:this.ikNode_14,p:{rotation:16.0269,x:77.3,y:250.9,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:16.0283,x:73.05,y:239.55,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:-90.5734,x:231,y:163.8,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.123,x:127.65,y:143.05,scaleX:0.9997,scaleY:0.9997}},{t:this.ikNode_1,p:{rotation:1.123,x:128.25,y:112,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31.1}},{t:this.ikNode_4,p:{rotation:16.0275,x:83.9,y:192.85,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-6.4708,x:175.85,y:435.65,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-6.652,x:162.5,y:319.65,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:3.5957,x:132.6,y:275.65,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-103.0995,x:220.85,y:177.35,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-20.0306,x:188.75,y:194.75,regX:23.9,regY:58.3}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1117,x:107.45,y:332.6}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.5959,x:129.1,y:235.25,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.5597,x:103.55,y:436.15,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.5593,x:104.2,y:418.95,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.6522,x:170.6,y:405.35,regX:13}},{t:this.ikNode_14,p:{rotation:14.8734,x:79,y:252.35,scaleX:0.9994,scaleY:0.9994}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:14.8767,x:74.4,y:240.65,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-91.7573,x:228.95,y:165.6,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1134,x:127.5,y:143.7,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1134,x:128.05,y:112.55,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:14.8736,x:84.45,y:194.2,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-6.6523,x:176.5,y:436.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-5.6947,x:162.2,y:319.75,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:3.4036,x:132.9,y:275.35,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-94.3031,x:223.5,y:183.8,regY:49.9,regX:16.9}},{t:this.ikNode_6,p:{rotation:-18.4034,x:187.65,y:195.3,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1099,x:107.8,y:332.3}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.4031,x:129.35,y:234.8,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.523,x:103.95,y:435.75,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.5226,x:104.65,y:418.55,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-6.0736,x:169.2,y:405.55,regX:13}},{t:this.ikNode_14,p:{rotation:13.8135,x:80.95,y:252.45,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:13.8158,x:76,y:240.85,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-84.6186,x:233.1,y:173,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1108,x:127.6,y:143.35,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1108,x:128.2,y:112.2,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:13.8132,x:85.4,y:194.1,regY:46.4,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-5.6913,x:174.9,y:436.2,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-4.7354,x:161.85,y:319.7,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:3.2107,x:133.25,y:274.95,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-85.5125,x:224.85,y:191.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-16.7748,x:186.7,y:196.1,regX:23.9,regY:58.3}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1082,x:108.2,y:331.95}},{t:this.ikNode_16,p:{regY:91.1,rotation:3.2095,x:129.6,y:234.5,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.4871,x:104.35,y:435.15,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.4867,x:105,y:418.15,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.3,rotation:-5.4948,x:167.85,y:405.55,regX:13}},{t:this.ikNode_14,p:{rotation:12.7522,x:82.8,y:252.45,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:12.7553,x:77.65,y:241,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-77.4744,x:236.05,y:182,regY:13.1,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.109,x:127.75,y:143.05,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.109,x:128.35,y:111.85,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:12.7534,x:86,y:193.9,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-4.7301,x:173.3,y:436.2,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-3.7775,x:161.45,y:319.75,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:3.0169,x:133.6,y:274.6,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-76.7151,x:225.05,y:200.15,regY:49.9,regX:16.9}},{t:this.ikNode_6,p:{rotation:-15.1468,x:185.6,y:196.6,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1064,x:108.55,y:331.65}},{t:this.ikNode_16,p:{regY:91.2,rotation:3.0177,x:129.8,y:234.25,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.4504,x:104.75,y:434.7,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.4508,x:105.45,y:417.75,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-4.9157,x:166.45,y:405.9,regX:13}},{t:this.ikNode_14,p:{rotation:11.6923,x:84.7,y:252.45,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:11.6948,x:79.35,y:241.3,regY:48.3,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-70.3302,x:237.6,y:192.1,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1073,x:127.85,y:142.75,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1073,x:128.5,y:111.5,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:11.6936,x:86.75,y:193.85,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-3.7676,x:171.65,y:436.2,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-2.8197,x:161.1,y:319.7,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:2.8249,x:134,y:274.25,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-67.9185,x:223.35,y:208.85,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-13.5193,x:184.5,y:197.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1038,x:108.95,y:331.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:2.825,x:130.05,y:233.65,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.4145,x:105.3,y:434.25,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.4141,x:105.8,y:417.35,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-4.337,x:165,y:406,regX:13}},{t:this.ikNode_14,p:{rotation:10.6321,x:86.65,y:252.45,scaleX:0.9994,scaleY:0.9994}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:10.6341,x:81,y:241.25,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-63.1859,x:237.15,y:202.6,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1055,x:128,y:142.45,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1055,x:128.7,y:111.2,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:10.6332,x:87.6,y:193.65,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-2.8062,x:170,y:436.15,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-1.861,x:160.75,y:319.7,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:2.6312,x:134.15,y:273.85,regY:24.8,regX:30.6}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-59.1235,x:220.25,y:217.05,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-11.8911,x:183.45,y:197.9,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.102,x:109.3,y:331}},{t:this.ikNode_16,p:{regY:91.1,rotation:2.6324,x:130.15,y:233.25,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.3786,x:105.55,y:433.8,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.3782,x:106.25,y:416.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-3.758,x:163.6,y:406.05,regX:13}},{t:this.ikNode_14,p:{rotation:9.5712,x:88.5,y:252.4,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:9.575,x:82.7,y:241.4,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-56.0419,x:235.05,y:212.65,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1038,x:128.1,y:142.15,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1038,x:128.85,y:110.85,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:9.5731,x:88.4,y:193.5,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-1.8447,x:168.4,y:436.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:-0.9037,x:160.35,y:319.75,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:2.4384,x:134.65,y:273.5,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-50.3253,x:216.1,y:224.35,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-10.2631,x:182.3,y:198.4,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:109.75,y:330.7}},{t:this.ikNode_16,p:{regY:91.1,rotation:2.439,x:130.55,y:232.95,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.3419,x:105.95,y:433.45,scaleX:0.9995,scaleY:0.9995,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.3414,x:106.75,y:416.45,scaleX:0.9992,scaleY:0.9992,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-3.1793,x:162.15,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:8.511,x:90.45,y:252.35,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:8.5132,x:84.4,y:241.45,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-48.8962,x:231.55,y:221.85,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:128.25,y:141.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1012,x:129,y:110.5,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:8.5134,x:89.3,y:193.45,regY:46.4,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:-0.8837,x:166.8,y:436.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:0.049,x:159.95,y:319.65,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:2.2464,x:135,y:273.1,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-41.53,x:211.4,y:230.35,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-8.6355,x:181.2,y:198.95,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:110.3,y:330.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:2.2464,x:130.8,y:232.55,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.306,x:106.4,y:432.85,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.3055,x:107.2,y:416.05,scaleX:0.9992,scaleY:0.9992,regX:11.3}},{t:this.ikNode_24,p:{regY:76.4,rotation:-2.6001,x:160.7,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:7.4501,x:92.5,y:252.2,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:7.4524,x:86.1,y:241.55,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-41.7539,x:227.25,y:230.15,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:128.4,y:141.5,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:129.15,y:110.15,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:7.4533,x:90,y:193.25,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:0.0726,x:165.15,y:435.9,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:1.0078,x:159.5,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:2.0528,x:135.35,y:272.75,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-32.7333,x:206.45,y:235.3,regY:49.8,regX:17}},{t:this.ikNode_6,p:{rotation:-7.0067,x:180,y:199.45,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0968,x:110.7,y:330.05}},{t:this.ikNode_16,p:{regY:91.1,rotation:2.053,x:131,y:232.15,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.2693,x:106.85,y:432.35,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.2696,x:107.45,y:415.65,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-2.0211,x:159.4,y:406.25,regX:13.1}},{t:this.ikNode_14,p:{rotation:6.39,x:94.3,y:252.1,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:6.3917,x:87.8,y:241.6,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-34.6089,x:222.3,y:237.4,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0977,x:128.5,y:141.15,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0977,x:129.3,y:109.8,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:6.3938,x:90.9,y:193.15,regY:46.4,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:1.0342,x:163.5,y:435.9,regY:25.5}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:1.9687,x:159,y:319.6,regX:21.8,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.8627,x:135.8,y:272.35,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-25.9646,x:200.95,y:239.9,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-5.382,x:178.9,y:200.05,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0976,x:111.1,y:329.7}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.8631,x:131.3,y:231.85,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.236,x:107.2,y:432,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.2355,x:107.95,y:415.35,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-1.445,x:157.85,y:406.25,regX:13}},{t:this.ikNode_14,p:{rotation:5.333,x:96.3,y:251.95,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:5.3332,x:89.6,y:241.6,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-27.4656,x:216.8,y:244.05,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:128.75,y:140.9,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:129.55,y:109.55,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:5.3349,x:91.7,y:193.05,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:1.9979,x:161.9,y:435.7,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:2.9292,x:158.7,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.6726,x:136.2,y:272,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-19.1954,x:195.2,y:243.75,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-3.7563,x:177.8,y:200.75,regX:23.9,regY:58.3}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:111.55,y:329.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.6723,x:131.6,y:231.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.2019,x:107.7,y:431.6,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.2023,x:108.4,y:415,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-0.8691,x:156.4,y:406.25,regX:13}},{t:this.ikNode_14,p:{rotation:4.2744,x:98.35,y:251.75,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:4.2755,x:91.4,y:241.65,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-20.3225,x:210.45,y:250.1,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129,y:140.65,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:129.8,y:109.3,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:4.276,x:92.55,y:193.05,regY:46.5,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:2.9621,x:160.35,y:435.6,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:3.8897,x:158.35,y:319.8,regX:21.9,regY:72.3}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.4817,x:136.6,y:271.65,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-12.426,x:189.1,y:247,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-2.131,x:176.65,y:201.15,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:111.95,y:329.1}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.4816,x:131.95,y:231.25,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1686,x:108.05,y:431.2,scaleX:0.9996,scaleY:0.9996,regY:16.8,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.169,x:108.75,y:414.65,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:-0.2923,x:155,y:406.3,regX:13}},{t:this.ikNode_14,p:{rotation:3.2172,x:100.35,y:251.6,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:3.2176,x:93.15,y:241.65,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:-13.1793,x:203.4,y:255.55,regY:13.2,scaleX:0.9986,scaleY:0.9986}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.2,y:140.4,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130,y:109,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:3.2187,x:93.55,y:192.85,regY:46.4,regX:10.6}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:3.9262,x:158.65,y:435.5,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:4.8504,x:157.9,y:319.7,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.2916,x:137,y:271.3,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:-5.6569,x:182.7,y:249.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:-0.5057,x:175.5,y:201.75,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.25,y:328.75}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.2918,x:132.2,y:230.9,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1354,x:108.5,y:430.9,scaleX:0.9996,scaleY:0.9996,regY:16.9,regX:14.2}},{t:this.ikNode_26,p:{rotation:1.1357,x:109.2,y:414.25,scaleX:0.9993,scaleY:0.9993,regX:11.2}},{t:this.ikNode_24,p:{regY:76.3,rotation:0.2783,x:153.6,y:406.2,regX:13.1}},{t:this.ikNode_14,p:{rotation:2.1593,x:102.3,y:251.4,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:2.1599,x:95.1,y:241.6,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:-6.0368,x:195.95,y:260.1,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.45,y:140.15,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.25,y:108.75,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:2.1597,x:94.3,y:192.75,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:4.8899,x:157.1,y:435.35,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8117,x:157.4,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.25,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1157,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1012,x:112.65,y:328.45}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1011,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1012,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1012,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:5.854,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8117,x:157.4,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.25,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1157,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1012,x:112.65,y:328.45}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1011,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1012,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1012,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:5.854,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1012,x:112.65,y:328.45}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1011,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1012,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1012,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:5.854,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.45}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1011,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1012,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1012,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:5.854,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.45}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1011,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1012,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1012,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:5.854,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.45}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1011,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1012,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1012,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9992,scaleY:0.9992,rotation:5.854,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.45}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1012,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1012,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8539,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1013,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8539,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1014,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1014,x:188.1,y:263.95,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8539,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8108,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1061,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8539,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8539,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1016,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1016,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8539,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1016,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8551,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8539,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.7,rotation:1.1003,x:112.65,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.6,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.1002,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.9,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.45,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.85,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.25,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.5,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.35,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.2,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.25,y:251.05,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.1003,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.1003,x:129.65,y:139.85,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.1003,x:130.45,y:108.45,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.1,y:192.6,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.4,y:435.1,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1053,x:176.2,y:251.6,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1148,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8107,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.1004,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.1005,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.1005,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.1007,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.1007,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.1007,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8542,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.55,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.853,x:155.35,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1044,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0994,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0994,x:132.45,y:230.6,regX:56.6}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0994,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0994,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.35,y:230.6,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0994,x:96.8,y:241.5,regY:48.2,regX:13}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.35,y:230.6,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0995,x:109.1,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0986,x:96.9,y:241.5,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.35,y:230.6,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0987,x:109.05,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0996,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0986,x:96.9,y:241.5,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0996,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.35,y:230.6,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0987,x:109.05,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0987,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0986,x:96.9,y:241.5,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0987,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.4}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.35,y:230.55,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0987,x:109.05,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0987,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0986,x:96.9,y:241.5,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0987,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.55,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0998,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.2,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.35,y:230.55,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0987,x:109.05,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.85,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.15,regX:13}},{t:this.ikNode_14,p:{rotation:1.0987,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0986,x:96.9,y:241.5,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0987,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0998,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.4,y:319.5,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0989,x:137.35,y:270.8,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.2,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.2,y:202.15,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.8,y:328.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.35,y:230.55,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0987,x:109.05,y:430.3,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.0999,x:109.65,y:413.8,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152.05,y:406.1,regX:13}},{t:this.ikNode_14,p:{rotation:1.0987,x:104.2,y:251,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0986,x:96.9,y:241.45,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0987,x:188.1,y:263.9,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.6,y:139.8,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.4,y:108.4,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0989,x:95.05,y:192.55,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.4,y:435.05,regY:25.4}}]},1).to({state:[{t:this.ikNode_22,p:{rotation:5.8098,x:157.35,y:319.5,regX:21.9,regY:72.2}},{t:this.ikNode_18,p:{scaleX:0.9985,scaleY:0.9985,rotation:1.0989,x:137.35,y:270.75,regY:24.8,regX:30.7}},{t:this.ikNode_8,p:{scaleX:0.9983,scaleY:0.9983,rotation:1.1035,x:176.15,y:251.5,regY:49.8,regX:16.9}},{t:this.ikNode_6,p:{rotation:1.1139,x:174.15,y:202.15,regX:23.9,regY:58.2}},{t:this.ikNode_20,p:{regX:13.8,rotation:1.0985,x:112.75,y:328.35}},{t:this.ikNode_16,p:{regY:91.1,rotation:1.0985,x:132.3,y:230.55,regX:56.5}},{t:this.ikNode_28,p:{rotation:1.0987,x:109,y:430.25,scaleX:0.9995,scaleY:0.9995,regY:16.8,regX:14.3}},{t:this.ikNode_26,p:{rotation:1.099,x:109.6,y:413.8,scaleX:0.9992,scaleY:0.9992,regX:11.2}},{t:this.ikNode_24,p:{regY:76.4,rotation:0.8533,x:152,y:406.1,regX:13}},{t:this.ikNode_14,p:{rotation:1.0987,x:104.15,y:250.95,scaleX:0.9995,scaleY:0.9995}},{t:this.ikNode_12,p:{scaleX:0.9996,scaleY:0.9996,rotation:1.0986,x:96.85,y:241.45,regY:48.2,regX:13.1}},{t:this.ikNode_10,p:{regX:12.8,rotation:1.0987,x:188.05,y:263.85,regY:13.2,scaleX:0.9987,scaleY:0.9987}},{t:this.ikNode_2,p:{regY:10.1,rotation:1.0985,x:129.55,y:139.75,scaleX:0.9996,scaleY:0.9996}},{t:this.ikNode_1,p:{rotation:1.0985,x:130.35,y:108.35,regX:29.5,scaleX:0.9997,scaleY:0.9997,regY:31}},{t:this.ikNode_4,p:{rotation:1.0989,x:95,y:192.5,regY:46.4,regX:10.5}},{t:this.ikNode_30,p:{scaleX:0.9993,scaleY:0.9993,rotation:5.8522,x:155.35,y:435,regY:25.4}}]},1).wait(1));

	// Каркас_левой_руки
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ACGg8QgtgGgBAAQAJgXAEgZIACgeQADhzAOiLQABhXAUhTQAHgdAPgaQATggAmgIQAUgDAaAAIATACQBhAHA+BIQA3A/AfBQIAIAYIAOApQAVA2gGA5IgCAXQgIBRgFA9QgFA3AJAlIhhgHQgSAtgYAqQgNAZgXgMQgXAkgcAgIgiApQgjAqgSAbQgSASgVAQIgMAJIgyAiQg8Aqg7AcQiLBOiZAjIgJACIhpCPIgVAAIgqgCIgVgCQgagEgWgOQgfgVgVggIB4gtIAYgkIgyhHIgegsIAFgDIA7AKIBgAQQAEAAACABIBFgqQBjg5BVhQQA3gtA4gzIA9g5IAuiUQBGAJBMALICzAY");
	this.shape.setTransform(779.6679,211.0719);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AmUKbIgqgCIgVgCQgagEgWgOQgfgVgVggIB4gtIAYgkIgyhHIgegsIAFgDIA7AKIBgAQIAGABIBFgqQBjg5BVhQQA3gtA4gzIA9g5IAuiUICSAUICzAYIizgYIiSgUIgugGQAJgXAEgZIACgeQADhzAOiLQABhXAUhTQAHgdAPgaQATggAmgIQAUgDAaAAIATACQBhAHA+BIQA3A/AfBQIAIAYIAOApQAVA2gGA5IgCAXIgNCOQgFA3AJAlIhhgHQgSAtgYAqQgNAZgXgMQgXAkgcAgIgiApQgjAqgSAbQgSASgVAQIgMAJIgyAiQg8Aqg7AcQiLBOiZAjIgJACIhpCPg");
	this.shape_1.setTransform(779.6679,211.0719);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("ACAhCQgugFAAAAQAIgXADgaIACgdQAAhzAMiMQAAhZAThSQAGgdAQgaQATggAlgJQAVgEAaAAIASABQBgAGBABIQA5A/AfBPIAJAXIAOApQAVA2gEA5IgCAXQgIBRgDA8QgDA3AKAkIhigFQgPAtgYAqQgOAagXgMQgVAlgcAhIghApQghArgRAbQgRASgVARIgNAKIgwAjQg7Asg6AeQiJBRiYAoIgJACIhlCRIgVABIgqAAIgVgCQgagDgXgOQgfgUgWgfIB3gwIAXgmQgdgmgXgfIgggrIAGgDQAaAEAhAEIBgANQAEABADAAIBDgrQBgg9BVhRQA0gvA3g0IA8g7IAriWICSAQICzAV");
	this.shape_2.setTransform(781.0897,211.9975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AmxKkIgVgCQgagDgXgOQgfgUgWgfIB3gwIAXgmIg0hFIgggrIAGgDIA7AIIBgANIAHABIBDgrQBgg9BVhRIBrhjIA8g7IAriWICSAQICzAVIizgVIiSgQIgugFQAIgXADgaIACgdQAAhzAMiMQAAhZAThSQAGgdAQgaQATggAlgJQAVgEAaAAIASABQBgAGBABIQA5A/AfBPIAJAXIAOApQAVA2gEA5IgCAXQgIBRgDA8QgDA3AKAkIhigFQgPAtgYAqQgOAagXgMQgVAlgcAhIghApQghArgRAbQgRASgVARIgNAKIgwAjQg7Asg6AeQiJBRiYAoIgJACIhlCRIgVABg");
	this.shape_3.setTransform(781.0897,211.9975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(1,1,1).p("AB5hJQgugDAAgBQAHgYADgZIABgdQgDhzAMiOQgBhXARhUQAGgdAPgaQATghAlgJQAUgEAaAAIATABQBgAEBBBHQA6A+AgBPIAJAXIAPAoQAWA2gEA6IgCAXQgGBRgDA6QgCA4AMAiIhigDQgPAugWArQgOAZgXgLQgUAlgbAhQgOAWgSAUQggAtgQAbIglAkIgMAKIgwAlQg6Atg5AgQiGBUiXAtIgJACIhhCUIgVACIgqAAIgVgBQgbgCgWgNQgggTgXgfIB2gzIAVgmIg2hEIgggqIAFgEQAbADAgAEIBhAKIAHABIBCgtQBfg/BRhUQA0gxA1g1QAdgcAdghIAoiYICSAOQBXAHBdAJ");
	this.shape_4.setTransform(782.5382,212.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("Am5KsQgbgCgWgOQgggSgXgfIB2gzIAVgmIg2hEIgggqIAFgEIA7AHIBhALIAHAAIBCgtQBfg/BRhUIBphnQAdgbAdghIAoiXICSANIC0ARIi0gRIiSgNIgugFQAHgXADgZIABgeQgDhzAMiNQgBhYARhUQAGgdAPgaQATghAlgJQAUgEAaAAIATABQBgAFBBBGQA6A+AgBPIAJAXIAPApQAWA1gEA6IgCAXQgGBRgDA6QgCA4AMAiIhigCQgPAtgWArQgOAagXgMQgUAlgbAhQgOAWgSAUQggAtgQAbIglAkIgMAKIgwAkQg6Atg5AhQiGBViXAsIgJACIhhCUIgVACIgqAAg");
	this.shape_5.setTransform(782.5382,212.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(1,1,1).p("ABwhPQgtgCgBgBQAHgXADgaIAAgeQgGhyALiQQgChXAQhUQAGgdAOgbQASggAlgKQAVgFAaAAIASABQBhADBBBGQA7A9AhBOIAJAYIAQAoQAXA2gEA4IgBAYQgFBRgCA5QgBA3ANAiIhigBQgOAwgVApQgNAbgYgMQgUAlgZAiQgOAWgRAVQgfAtgPAcQgQATgUASIgMAKIguAmQg5Avg4AhQiEBZiVAwIgJADIhdCXIgWACIgpABIgWAAQgbgCgWgNQgggRgZgeIB1g3IAVgnQgfgkgZgeIghgpIAFgEQAbACAgADIBhAIIAGABIBCgvQBdhCBPhWQAygyA0g3IA4g+IAkiaICTAKIC0AN");
	this.shape_6.setTransform(784.15,213.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AmuK2QgagCgXgNQgggRgZgeIB1g3IAVgnIg4hCIghgpIAEgEIA8AFIBhAIIAGABIBCgwQBdhBBPhWQAygzA0g2IA4g+IAkiaICTAKIC0ANIi0gNIiTgKIgugDQAHgXACgaIABgdQgGhzALiQQgChXAQhUQAGgdAOgaQASgiAlgJQAVgEAZgBIATABQBhADBBBGQA6A+AiBNIAJAYIAQAoQAWA1gDA6IgBAXQgFBRgCA6QgBA3ANAhIhigBQgOAvgVAqQgNAbgYgNQgUAmgZAiQgOAWgRAVQgfAtgPAcQgQATgUASIgMAKIguAlQg5Awg4AhQiEBYiVAxIgJADIhdCWIgWADIgpABg");
	this.shape_7.setTransform(784.15,213.8);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(1,1,1).p("ABmhVQgugBAAgBQAHgYABgZIAAgeQgIhzAJiRQgDhXAPhVQAFgcAOgbQASghAlgKQAVgFAagBIASABQBgABBDBFQA7A9AjBOIAJAXIAQAoQAYA0gDA7IgBAXQgDBRgBA5QgBA3AOAgIhhABABmhVQBHADBMAEIC1AJQgNAvgVArQgMAagZgMQgSAngZAiQgNAVgQAWQgfAugNAcQgPAUgUASIgLALIguAnQg4Axg3AiQiBBdiUA0IgJADIhZCaIgVACQgVADgVAAIgVAAQgbgBgWgMQgigRgYgdIBzg6IATgnIg5hBIgjgoIAFgEQAbACAgABIBiAGIAGAAIBAgxQBbhFBNhXQAxg1Ayg4QAbgdAbgig");
	this.shape_8.setTransform(785.9,214.7);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AmiK/QgbgBgXgMQgigRgYgeIBzg5IAUgoIg6hAIgjgoIAFgFIA8AEIBhAFIAGAAIBAgwQBchFBMhXIBjhtQAbgdAbgjIAiiaICSAHIC1AJIi1gJIiSgHIgvgCQAHgYACgaIgBgdQgHhzAIiRQgDhXAPhVQAFgcAOgbQASghAlgKQAVgFAZAAIATAAQBgABBDBGQA8A9AiBNIAJAXIARAoQAXA0gDA6IgBAYQgEBRAAA4QgBA3AOAhIhhABQgNAvgVArQgMAagZgMQgSAngZAiQgNAVgRAWQgeAugNAcQgPAUgUASIgMAKIgtAnQg3Ayg4AiQiBBciUA1IgJADIhZCZIgUADQgWACgVABg");
	this.shape_9.setTransform(785.9,214.7);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(1,1,1).p("ABchbQgugBAAAAQAGgZABgZIgBgeQgKhyAHiTQgEhXAOhUQAFgdAOgbQARghAlgLQATgFAbgBIASAAQBhAABDBFQA8A7AkBNIAKAYIARAnQAYA1gCA6IgBAXQgDBSAAA2QABA3APAfIhhADABchbQBHABBMACQBXACBeADQgMAwgUArQgLAagZgLQgRAmgZAjQgMAXgQAVQgdAvgMAcIgiAnIgLALIgtAoQg2Azg2AkQh/BgiSA5IgJADIhVCcIgUADIgqAEIgVAAQgbAAgXgLQgigQgZgdIBxg9IASgoIg7g/IgkgnIAFgEQAbABAhABIBhACQAEAAADABIA+gzQBZhHBKhaQAwg1Awg6IA1hBg");
	this.shape_10.setTransform(787.675,215.575);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AnJK8QgigQgZgdIBxg9IASgoIg7g/IgkgnIAFgEIA8ACIBhACIAHABIA+gzQBZhHBKhaQAwg1Awg6IA1hBIAdicICTADIC1AFIi1gFIiTgDIgugBQAGgZABgZIgBgeQgKhyAHiTQgEhXAOhUQAFgdAOgbQARghAlgLQATgFAbgBIASAAQBhAABDBFQA8A7AkBNIAKAYIARAnQAYA1gCA6IgBAXQgDBSAAA2QABA3APAfIhhADQgMAwgUArQgLAagZgLQgRAmgZAjQgMAXgQAVQgdAvgMAcIgiAnIgLALIgtAoQg2Azg2AkQh/BgiSA5IgJADIhVCcIgUADIgqAEIgVAAQgbAAgXgLg");
	this.shape_11.setTransform(787.675,215.575);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(1,1,1).p("ABShiQguABAAgBQAFgYABgZIgBgeQgOhyAHiUQgGhYANhUQAEgdAOgbQAQgiAlgKQAUgGAagBIATAAQBhgCBEBEQA9A7AkBMIAKAXIASAoQAYA0gBA6IAAAXQgCBRABA2QACA3AQAdIhhAGABShiICTABQBXAABeABQgLAwgTAsQgKAagagMQgRAngXAkIgbAtQgdAugKAdIghAoIgLALIgrAqQg0Azg1AmQh8BkiRA9IgJADIhQCeIgVAEIgqAFIgVABQgbABgXgLQgigPgagcIBvhAIASgoQgigigcgbIgkgmIAEgFIA8AAIBhAAIAHAAIA9g0QBXhKBIhcQAug2Aug7IAzhDg");
	this.shape_12.setTransform(789.475,216.4275);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("Am+LFQgigPgagcIBvhAIASgoIg+g9IgkgmIAEgFIA8AAIBhAAIAHAAIA9g0QBXhKBIhcQAug2Aug7IAzhDIAaieICTABIC1ABIi1gBIiTgBIguAAQAFgYABgZIgBgeQgOhyAHiUQgGhYANhUQAEgdAOgbQAQgiAlgKQAUgGAagBIATAAQBhgCBEBEQA9A7AkBMIAKAXIASAoQAYA0gBA6IAAAXQgCBRABA2QACA3AQAdIhhAGQgLAwgTAsQgKAagagMQgRAngXAkIgbAtQgdAugKAdIghAoIgLALIgrAqQg0Azg1AmQh8BkiRA9IgJADIhQCeIgVAEIgqAFIgVABIgEAAQgZAAgVgKg");
	this.shape_13.setTransform(789.475,216.4275);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#000000").ss(1,1,1).p("ABIhnQguABAAAAQAEgZABgZIgCgeQgQhxAFiWQgIhYAMhUQAFgdANgcQAQghAlgLQATgHAagBIATgBQBggBBGBCQA9A6AmBMIAKAXIASAnQAaA0AAA5IAAAYQgBBSACA0QACA3ASAbIhhAIABIhnQBHgCBMgBQBXgCBegBQgKAxgSAsQgKAagagLQgQAngWAkQgMAXgOAWQgbAwgJAcIggAqIgLALIgqArQgzA1g0AnQh6BniOBBIgJAEIhMCgIgUAEQgVAEgVACIgVACQgbACgXgKQgjgOgbgcIBuhDIAQgpIg/g7IgmglIAFgFQAbAAAhgBIBhgDIAGAAIA8g2QBVhNBFhdQAtg4Atg8IAxhFg");
	this.shape_14.setTransform(791.275,217.2081);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AmyLPQgjgOgbgcIBuhDIAQgpIg/g7IgmglIAFgFIA8gBIBhgDIAGAAIA8g2QBVhNBFhdIBah0IAxhFIAWieICTgDIC1gDIi1ADIiTADIguABQAEgZABgZIgCgeQgQhxAFiWQgIhYAMhUQAFgdANgcQAQghAlgLQATgHAagBIATgBQBggBBGBCQA9A6AmBMIAKAXIASAnQAaA0AAA5IAAAYQgBBSACA0QACA3ASAbIhhAIQgKAxgSAsQgKAagagLQgQAngWAkQgMAXgOAWQgbAwgJAcIggAqIgLALIgqArQgzA1g0AnQh6BniOBBIgJAEIhMCgIgUAEQgVAEgVACIgVACIgHABQgXAAgUgJg");
	this.shape_15.setTransform(791.275,217.2081);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#000000").ss(1,1,1).p("AA+htQguADAAgBQAEgYAAgaIgDgdQgRhxACiYQgHhXAJhVQAEgdANgcQAQghAkgMQATgGAbgCIASgBQBhgDBGBBQA+A5AnBMIALAWIASAnQAbA0AAA6IAAAXQAABSADAzQADA3ATAaIhhAJAA+htICTgGIC0gHQgJAxgQAtQgKAcgagMQgPAngVAkIgZAuQgaAwgIAdQgOAWgRAUIgKAMIgpAsQgyA2gyApQh2BqiOBFIgIAEIhICiIgVAFIgpAIIgVACQgaACgYgJQgjgNgcgbIBshGIAPgpIhBg6QgUgTgTgRIAFgFIA7gDIBigGIAGAAIA7g4QBShOBDhgQArg5Asg9IAuhGg");
	this.shape_16.setTransform(793.1,217.9694);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AmnLYQgigNgcgbIBrhGIAQgpIhBg6IgmgkIAEgFIA8gDIBhgGIAGAAIA7g4QBShOBChgIBYh2IAuhGIASigICUgGIC0gHIi0AHIiUAGIguACQAFgYAAgaIgEgdQgRhxADiYQgHhXAJhVQAEgdANgcQAPghAlgMQATgGAbgCIASgBQBhgDBFBBQA/A5AmBMIAMAWIASAnQAbA0AAA6IAAAXQAABSADAzQADA3ATAaIhhAJQgJAxgQAtQgKAcgagMQgQAngUAkIgaAuQgZAwgJAdQgNAWgRAUIgKAMIgpAsQgyA2gzApQh2BqiNBFIgJAEIhHCiIgVAFIgpAIIgVACIgLAAQgUAAgUgHg");
	this.shape_17.setTransform(793.1,217.9694);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#000000").ss(1,1,1).p("AAzhyQgtADgBAAQAEgZgBgZIgEgeQgThwABiZQgJhYAKhUQADgdALgcQAPgjAlgMQATgGAbgDIASAAQBggFBHBAQBAA5AnBLIALAWIATAnQAbAzACA6IAAAXQACBRADAzQAEA3AUAYIhgAMAAzhyICTgJIC1gLQgIAxgQAtQgIAcgcgMQgOAngUAlIgYAvQgYAxgHAcIgeArIgKAMIgoAtQgvA4gyAqQh0BuiLBJIgJAEIhCCkIgVAFIgpAJIgVADQgaADgYgJQgkgMgcgaIBphJIAPgqQglgegdgaQgWgSgSgRIAEgEQAbgCAggDIBigIIAGgBIA4g5QBRhQBAhjQAqg5Aqg/IAshHg");
	this.shape_18.setTransform(794.95,218.7211);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AmaLgQgkgMgcgaIBphJIAPgqIhCg4IgogjIAEgEIA8gFIBhgIIAGgBIA5g5QBQhQBAhjQApg5Arg/IAshHIAPihICTgJIC0gLIi0ALIiTAJIguADQAEgZgBgZIgDgeQgUhwABiZQgJhYAJhUQAEgdALgcQAPgjAlgMQATgGAagDIATAAQBggFBHBAQBAA5AnBLIALAWIATAnQAbAzACA6IAAAXQABBRADAzQAFA3AUAYIhhAMQgHAxgRAtQgHAcgdgMQgNAngUAlIgZAvQgYAxgGAcIgeArIgKAMIgnAtQgxA4gxAqQh0BuiKBJIgJAEIhDCkIgUAFIgqAJIgVADIgNABQgTAAgSgHg");
	this.shape_19.setTransform(794.95,218.7211);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#000000").ss(1,1,1).p("AAoh4QgsAFgBgBQADgYgBgZIgEgeQgXhwAAibQgLhXAIhVQADgdAMgcQAPgiAkgNQATgGAagDIASgBQBigGBHA/QBAA3AoBLIAMAWIAUAnQAaAzADA5IABAYQADBRADAxQAGA3AVAWIhgAOAAoh4QBHgFBMgHQBXgHBegIQgIAxgOAuQgIAcgdgMQgMAogTAlIgXAvQgXAygGAdIgcArIgJAMIgnAvQguA5gxArQhwByiJBMIgJAEIg+CmIgUAGIgpAKIgVAEQgaADgZgIQgkgLgdgZIBohMIANgqIhEg2IgpgiIAFgFIA7gGIBhgLQAEgBACAAIA3g7QBOhSA9hkQAog7AphAIAqhIg");
	this.shape_20.setTransform(796.8,219.4168);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AmOLoQgjgLgegZIBohMIANgqIhDg2IgqgiIAFgFIA7gGIBhgLIAHgBIA3g7QBNhSA9hkQApg7AohAIAqhIIALijICTgMIC0gPIi0APIiTAMIgtAEQADgYgBgZIgDgeQgXhwgBibQgLhXAJhVQADgdAMgcQAPgiAigNQAUgGAagDIASgBQBigGBHA/QBAA3ApBLIALAWIATAnQAcAzACA5IABAYQACBRAEAxQAGA3AUAWIhgAOQgHAxgPAuQgIAcgcgMQgMAogTAlIgXAvQgXAygGAdIgcArIgJAMIgnAvQgvA5gwArQhwByiJBMIgJAEIg+CmIgUAGIgpAKIgVAEIgPABQgSAAgSgGg");
	this.shape_21.setTransform(796.8,219.4168);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#000000").ss(1,1,1).p("AAdh8QgsAFAAAAQACgZgCgZIgFgeQgYhvgDicQgMhXAHhVQADgdALgdQAPgiAjgNQATgIAbgDIASgBQBggHBJA+QBBA3ApBKIAMAWIAUAmQAcAzADA5IACAYQAEBRADAwQAIA2AVAVIhgAQAAdh8ICSgQQBYgJBdgKQgFAygPAtQgHAcgdgLQgLApgSAlQgKAYgMAYQgWAxgFAdQgLAXgQAWIgJAMIglAvQgtA7gvAtQhtB0iHBQIgJAFIg5CnIgUAHIgpALIgUAEQgaAEgZgHQgkgKgegYIBlhQIAMgqIhFg0IgqggIAEgFQAbgEAggFIBhgNQAEgBACAAIA1g8QBMhWA7hlQAlg8AohBIAohJg");
	this.shape_22.setTransform(798.7,220.0729);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AmBLwQgkgKgegYIBmhQIALgqIhFg0IgpggIADgFIA8gJIBggNIAGgBIA1g8QBMhWA7hlIBNh9IAohJIAIijICRgQIC0gTIi0ATIiRAQIgtAFQACgZgCgZIgFgeQgYhvgDicQgMhXAIhVQACgdALgdQAPgiAjgNQATgIAagDIATgBQBggHBJA+QBAA3AqBKIAMAWIAUAmQAcAzADA5IACAYQADBRAFAwQAGA2AWAVIhhAQQgEAygPAtQgHAcgdgLQgLApgSAlQgKAYgNAYQgVAxgFAdQgLAXgQAWIgJAMIglAvQgtA7gvAtQhtB0iHBQIgIAFIg6CnIgUAHIgoALIgVAEQgKACgKAAQgQAAgPgFg");
	this.shape_23.setTransform(798.7,220.0729);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("#000000").ss(1,1,1).p("AAUiBQgsAHAAgBQACgYgDgaIgFgdQgchvgEieQgNhXAGhUQADgeAKgcQAPgjAjgNQASgIAagDIATgCQBggJBKA+QBBA2ArBJIAMAWIAUAmQAeAzADA5IACAXQAEBRAFAvQAIA3AWATIhfASQgFAxgNAuQgGAcgegKQgKAogSAmQgJAYgLAYQgUAygEAdQgLAXgOAWIgJANIgkAwQgrA8guAuQhqB4iFBTIgIAFIg1CpIgUAHIgoAMIgUAFQgaAFgagGQgkgKgegXIBjhSIALgqQgngcgggXIgqgfIAEgFQAagFAggFIBggQQAEgBADAAIAzg+QBKhXA3hnQAlg9AkhCQAUgjASgoIAEikICSgSIC0gX");
	this.shape_24.setTransform(800.425,220.689);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AlzL4QgkgKgegXIBjhSIALgqIhHgzIgqgfIAEgFIA6gKIBggQIAHgBIAzg+QBKhXA3hnQAlg9AkhCQAUgjASgoIAEikICSgSIC0gXIi0AXIiSASIgsAGQACgYgDgaIgFgdQgchvgEieQgNhXAGhUQADgeAKgcQAPgjAjgNQASgIAagDIATgCQBggJBKA+QBBA2ArBJIAMAWIAUAmQAeAzADA5IACAXQAEBRAFAvQAIA3AWATIhfASQgFAxgNAuQgGAcgegKQgKAogSAmQgJAYgLAYQgUAygEAdQgLAXgOAWIgJANIgkAwQgrA8guAuQhqB4iFBTIgIAFIg1CpIgUAHIgoAMIgUAFQgLACgLAAQgPAAgPgDg");
	this.shape_25.setTransform(800.425,220.689);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#000000").ss(1,1,1).p("AANiFQgtAHgBAAQADgZgEgZQgCgOgEgPQgehvgGifQgOhXAFhVQABgdALgcQAOgjAjgOQATgIAZgEIATgCQBggJBKA8QBDA1ArBJIANAVIAUAmQAeAyAFA5IACAXQAFBSAGAtQAJA2AXASIhfAUQgEAygMAuQgGAcgdgKQgKAogRAnIgTAwQgUAzgBAcIgZAuIgIANIgiAxQgqA+gtAvQhmB6iCBYIgJAFIgwCqIgTAIIgoANIgVAFQgZAGgagGQgkgIgfgWIBhhVIAJgrIhIgwQgXgQgUgOIAEgGIA6gLIBggTIAGgBIAyg/QBGhZA1hpQAig+AkhDIAkhMIABikQBGgLBLgLQBWgNBdgO");
	this.shape_26.setTransform(802.05,221.2851);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AljL+QgkgIgfgWIBhhVIAKgrIhIgwIgsgeIAEgGIA6gLIBggTIAGgBIAyg/QBHhZA0hpIBGiBIAkhMIAAikICRgWICzgbIizAbIiRAWIgtAHQADgZgEgZQgCgOgEgPQgehvgGifQgOhXAFhVQABgdAMgcQANgjAjgOQAUgIAYgEIATgCQBggJBKA8QBDA1ArBJIANAVIAUAmQAfAyAEA5IABAXQAGBSAGAtQAJA2AXASIhgAUQgDAygMAuQgGAcgdgKQgKAogQAnIgUAwQgTAzgCAcIgYAuIgJANIgiAxQgpA+guAvQhmB6iCBYIgJAFIgwCqIgTAIIgoANIgVAFQgMADgNAAQgNAAgNgDg");
	this.shape_27.setTransform(802.05,221.2851);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#000000").ss(1,1,1).p("AAEiKQgsAJAAgBQABgYgEgZIgGgeQghhtgIihQgPhWAEhVQABgdAKgdQANgjAkgPQATgIAZgEIASgCQBggMBLA8QBDA0AtBIIAMAWIAWAlQAeAyAFA5IADAXQAHBRAGAsQAJA2AYARIhfAWQgCAxgLAvQgGAcgegKQgJApgPAmQgHAZgLAYQgSA0gBAcQgJAYgNAWIgJAOIghAyQgnA+gsAxQhiB9iABbIgIAFIgsCsIgTAIIgoAPIgUAFQgaAHgZgFQglgHgfgWIBehXIAIgrIhJgvIgsgdIAEgFQAagGAggHIBfgWIAGgBIAwhBQBEhaAyhqQAhhAAhhEIAihMIgEimQBGgMBLgMQBWgPBcgQ");
	this.shape_28.setTransform(803.675,221.846);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AlSMFQglgHgfgWIBehXIAIgrIhJgvIgsgdIAEgFIA6gNIBfgWIAGgBIAwhBQBEhaAyhqQAhhAAhhEIAihMIgEimICRgYICygfIiyAfIiRAYIgsAIQABgYgEgZIgGgeQghhtgIihQgPhWAEhVQABgdAKgdQANgjAkgPQATgIAZgEIASgCQBggMBLA8QBDA0AtBIIAMAWIAWAlQAeAyAFA5IADAXQAHBRAGAsQAJA2AYARIhfAWQgCAxgLAvQgGAcgegKQgJApgPAmQgHAZgLAYQgSA0gBAcQgJAYgNAWIgJAOIghAyQgnA+gsAxQhiB9iABbIgIAFIgsCsIgTAIIgoAPIgUAFQgPAEgOAAQgLAAgLgCg");
	this.shape_29.setTransform(803.675,221.846);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#000000").ss(1,1,1).p("AgDiOQgtAJAAAAQABgZgFgZIgHgdQgjhtgKiiQgRhWADhVQABgeAKgcQANgjAjgPQATgIAZgFIASgCQBggNBMA6QBDAzAuBIIANAWIAWAlQAfAxAGA5IACAXQAJBRAGArQAKA2AZAOIheAYQgCAygJAvQgFAcgfgKQgIAqgOAnIgRAwQgRA0ABAcIgWAvIgIAOIgfAzQgmA/gqAyQhfCAh+BfIgIAFIgmCtIgTAJIgnAPIgVAHQgZAHgagFQgkgGghgUIBchaIAHgsQgpgYghgUIgtgcIADgFIA6gPIBfgYIAGgCIAuhBQBChdAuhrQAfhBAghFIAfhNIgGimICPgcQBWgRBcgS");
	this.shape_30.setTransform(805.325,222.3522);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AlCMKQgkgGghgUIBchaIAHgsIhKgsIgtgcIADgFIA6gPIBfgYIAGgCIAuhBQBChdAuhrIA/iGIAfhNIgGimICPgcICygjIiyAjIiPAcIgtAJQABgZgFgZIgHgdQgjhtgKiiQgRhWADhVQABgeAKgcQANgjAjgPQATgIAZgFIASgCQBggNBMA6QBDAzAuBIIANAWIAWAlQAfAxAGA5IACAXQAJBRAGArQAKA2AZAOIheAYQgCAygJAvQgFAcgfgKQgIAqgOAnIgRAwQgRA0ABAcIgWAvIgIAOIgfAzQgmA/gqAyQhfCAh+BfIgIAFIgmCtIgTAJIgnAPIgVAHQgPAEgQAAQgKAAgKgCg");
	this.shape_31.setTransform(805.325,222.3522);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#000000").ss(1,1,1).p("AgLiRQgtAKAAgBQAAgYgFgZIgIgdQglhsgMijQgShWAChWQAAgdAKgdQAMgkAjgPQATgJAZgEIATgDQBegNBNA5QBEAyAvBHIANAVIAXAlQAfAwAHA6IADAXQAJBRAHApQALA2AaANIheAaQAAAxgJAwQgFAcgfgKQgGAqgOAoQgGAYgJAYQgQA1ACAbQgIAYgMAYIgIAOIgeA0QgkBAgpAzQhbCCh7BjIgIAFIghCuIgTAKIgnAQIgUAHQgZAIgagEQglgFghgUIBahcIAGgsIhMgqQgZgOgVgMIAEgGIA5gQIBegbQAEgBACgBIAshDQA/heAshtQAdhBAehGIAehOIgLimQBEgQBKgQICxgm");
	this.shape_32.setTransform(806.975,222.8264);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AkxMQQglgFghgUIBahcIAGgsIhMgqIgugaIAEgGIA5gQIBegbIAGgCIAshDQA/heAshtQAdhBAehGIAehOIgLimICOggICxgmIixAmIiOAgIgtAJQAAgYgFgZIgIgdQglhsgMijQgShWAChWQAAgdAKgdQAMgkAjgPQATgJAZgEIATgDQBegNBNA5QBEAyAvBHIANAVIAXAlQAfAwAHA6IADAXQAJBRAHApQALA2AaANIheAaQAAAxgJAwQgFAcgfgKQgGAqgOAoQgGAYgJAYQgQA1ACAbQgIAYgMAYIgIAOIgeA0QgkBAgpAzQhbCCh7BjIgIAFIghCuIgTAKIgnAQIgUAHQgRAFgSAAIgQgBg");
	this.shape_33.setTransform(806.975,222.8264);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#000000").ss(1,1,1).p("AgUiVQgsALAAAAQgBgZgFgZIgJgcQgnhsgPikQgShWAAhVQAAgdAJgeQAMgjAjgQQATgJAZgFIATgDQBegPBNA4QBFAxAwBHIANAVIAXAkQAhAwAHA6IADAXQALBRAHAoQANA1AaALIheAcQABAygIAvQgDAdghgKQgFAqgMAoQgGAZgJAYQgOA1ADAbIgTAwIgHAOIgdA1QgiBBgnA0QhYCGh4BlIgHAGIgdCvIgTAKIgmARIgUAIQgZAIgagDQgmgDgggUIBXhfIAEgrIhMgoQgagOgWgMIAEgFIA4gSIBegdQAEgCACAAIAqhFQA9hgAphtQAbhCAbhHIAdhPIgQinQBEgRBKgRICwgr");
	this.shape_34.setTransform(808.65,223.2723);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AkgMVQglgDgigUIBXhfIAFgrIhMgoIgvgaIADgFIA4gSIBegdIAGgCIAqhFQA9hgAohtIA3iJIAdhPIgQinICOgiICwgrIiwArIiOAiIgtALQAAgZgGgZIgIgcQgohsgOikQgShWAAhVQAAgdAJgeQAMgjAjgQQASgJAagFIATgDQBegPBNA4QBFAxAwBHIANAVIAXAkQAhAwAHA6IADAXQALBRAGAoQANA1AbALIheAcQABAygIAvQgDAdghgKQgFAqgMAoQgHAZgIAYQgOA1ADAbIgTAwIgHAOIgdA1QgiBBgnA0QhYCGh4BlIgHAGIgeCvIgSAKIgmARIgUAIQgTAGgTAAIgNgBg");
	this.shape_35.setTransform(808.65,223.2723);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#000000").ss(1,1,1).p("AgciYQgsAMgBgBQgBgYgGgZIgJgcQgqhrgQimQgUhVgBhWQAAgdAJgdQALgkAigQQATgJAagGIASgDQBegQBOA3QBGAwAwBGIAOAVIAYAkQAgAwAJA5IADAXQAMBRAHAmQAOA2AaAJIhcAeQABAygGAvQgDAdghgJQgEApgMApQgFAZgIAYQgMA1ADAbQgGAZgLAYIgHAOIgbA1QghBCglA2QhVCIh0BoIgIAGIgYCwIgSAKIgmATIgTAIQgZAKgagDQglgDgigSIBUhiIAEgrQgrgVgjgRQgagNgVgLIADgGQAZgIAfgLIBcggQAEgBACgBIAphGQA6hhAlhvQAZhDAahHQANgmANgqIgTinICNgmQBUgWBbgY");
	this.shape_36.setTransform(810.325,223.6706);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AkPMaQglgDgigSIBUhiIAEgrIhOgmIgvgYIADgGIA4gTIBcggIAGgCIAphGQA6hhAlhvQAZhDAahHQANgmANgqIgTinICNgmICvguIivAuIiNAmIgtALQgBgYgGgZIgJgcQgqhrgQimQgUhVgBhWQAAgdAJgdQALgkAigQQATgJAagGIASgDQBegQBOA3QBGAwAwBGIAOAVIAYAkQAgAwAJA5IADAXQAMBRAHAmQAOA2AaAJIhcAeQABAygGAvQgDAdghgJQgEApgMApQgFAZgIAYQgMA1ADAbQgGAZgLAYIgHAOIgbA1QghBCglA2QhVCIh0BoIgIAGIgYCwIgSAKIgmATIgTAIQgTAHgUAAIgMAAg");
	this.shape_37.setTransform(810.325,223.6706);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#000000").ss(1,1,1).p("AglibIgsANQgCgagGgYIgKgcQgthpgSioQgVhVgChVQAAgdAIgeQAKgkAjgRQATgJAZgGIASgDQBegSBPA2QBGAwAyBFIAOAVIAYAjQAiAwAIA5IAEAXQANBQAIAmQANA0AcAIIhcAgQADAygGAvQgCAeghgKQgEAqgKApIgMAxQgLA2AFAaIgQAxIgHAPIgZA2QgfBDgkA2QhRCKhxBsIgIAHIgTCwIgSALIglATIgTAJQgZAKgagCQglgCgigRIBRhkIACgrIhOgkIgwgXIADgFIA3gVIBbgjQAEgBACgBIAnhHQA3hjAihwQAYhDAXhIQANgmALgrIgXinICMgpICugy");
	this.shape_38.setTransform(812.025,224.0348);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("Aj+MeQglgCgigRIBRhkIACgrIhOgkIgwgXIADgFIA3gVIBbgjIAGgCIAnhHQA3hjAihwIAviLQANgmALgrIgXinICMgpICugyIiuAyIiMApIgsANQgCgagGgYIgKgcQgthpgSioQgVhVgChVQAAgdAIgeQAKgkAjgRQATgJAZgGIASgDQBegSBPA2QBGAwAyBFIAOAVIAYAjQAiAwAIA5IAEAXQANBQAIAmQANA0AcAIIhcAgQADAygGAvQgCAeghgKQgEAqgKApIgMAxQgLA2AFAaIgQAxIgHAPIgZA2QgfBDgkA2QhRCKhxBsIgIAHIgTCwIgSALIglATIgTAJQgWAIgWAAIgHAAg");
	this.shape_39.setTransform(812.025,224.0348);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f().s("#000000").ss(1,1,1).p("AgtieQgsAOAAgBQgDgYgHgZIgKgcQgvhpgUioQgXhUgDhWQgBgdAIgeQAKgkAigRQATgJAZgHIATgDQBdgTBQA1QBIAuAyBFIANAUIAZAkQAjAuAJA5IAEAXQAOBRAIAkQAPA0AcAGIhbAiQAEAygFAwQgBAcgjgIQgCAqgJApIgLAyQgKA1AHAaIgPAyIgGAOIgYA3QgdBEgjA3QhNCNhuBvIgIAGIgOCxIgSALIgkAVIgTAJQgZAKgZAAQgmgBgjgQIBPhmIABgsQgsgSgkgQQgagLgWgKIADgGQAZgKAegMIBaglQAEgCACgBIAkhHQA1hlAfhxQAWhEAWhIIAUhSIgainICLgsICtg2");
	this.shape_40.setTransform(813.7,224.3601);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AjsMiQglgBgjgQIBPhmIABgsIhQgiIgxgVIADgGIA3gWIBaglIAGgDIAlhHQA0hlAfhxQAWhEAWhIIAUhSIgbinICMgsICtg2IitA2IiMAsIgsANQgBgYgIgZIgKgcQguhpgVioQgWhUgDhWQgCgdAJgeQAJgkAjgRQATgJAYgHIATgDQBdgTBQA1QBIAuAxBFIAPAUIAYAkQAjAuAJA5IAEAXQAOBRAIAkQAPA0AcAGIhbAiQAEAygFAwQgBAcgjgIQgCAqgJApIgKAyQgLA1AGAaIgPAyIgFAOIgZA3QgcBEgjA3QhOCNhtBvIgIAGIgNCxIgSALIglAVIgTAJQgXAKgZAAIgCAAg");
	this.shape_41.setTransform(813.7,224.3601);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f().s("#000000").ss(1,1,1).p("Ag2ihQgrAQAAgBQgDgYgIgZIgLgbQgwhogXiqQgYhUgEhWQgCgdAIgdQAJgkAjgSQASgKAZgHIASgDQBfgUBPAzQBIAuAzBDIAPAVIAZAjQAiAuALA5IAEAXQAPBQAIAjQAQA0AdAEIhbAkQAFAygDAwQgCAcgigIQgCAqgIApIgJAzQgJA1AIAZQgFAagJAZIgFAOIgXA4QgbBFggA4QhKCOhrByIgHAHIgJCxIgSAMIgkAVIgTAKQgYAMgZgBQgmAAgjgPIBMhoIAAgsQgtgRgkgOQgagLgXgJIADgGIA2gYIBZgnIAGgDIAihIQAyhnAchxQAUhEAThKIAThSIgfioQBCgWBJgYICrg6");
	this.shape_42.setTransform(815.4,224.6463);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("AjaMlQgmAAgjgPIBLhoIAAgsIhQgfIgxgUIACgGIA2gYIBagnIAGgDIAihIQAyhnAchxQAUhEAThKIAThSIgfioICLguICrg6IirA6IiLAuIgsAPQgDgYgHgZIgLgbQgwhogYiqQgYhUgDhWQgCgdAIgdQAJgkAigSQATgKAZgHIASgDQBegUBQAzQBIAuAyBDIAQAVIAZAjQAiAuALA5IAEAXQAPBQAIAjQAQA0AdAEIhbAkQAFAygDAwQgCAcgigIQgCAqgIApIgJAzQgJA1AIAZQgGAagIAZIgFAOIgXA4QgbBFghA4QhJCOhrByIgHAHIgKCxIgRAMIgkAVIgTAKQgXALgYAAIgCAAg");
	this.shape_43.setTransform(815.4,224.6463);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f().s("#000000").ss(1,1,1).p("Ag/ijQgqAQgBAAQgDgZgIgYIgMgbQgzhngairQgXhUgGhVQgCgdAHgeQAJgkAigTQASgJAagHIASgFQBdgVBRAzQBIAsA0BDIAPAVIAaAiQAjAuALA5IAFAWQAQBRAIAhQARA0AcACIhZAmQAGAygCAvQgBAegjgJQAAAqgHAqIgIAzQgIA0AJAaIgMAyIgGAPIgUA4QgZBFggA6QhFCQhoB1IgHAHIgECxIgSANIgjAWIgTAKQgWAMgbABQgmABgjgOIBJhqIgBgsQgtgQglgNIgygSIADgGIA1gaIBZgqQADgCACgBIAhhJQAvhoAZhyQARhFAShKIAQhSIgjioQBCgYBIgaQBSgdBYgg");
	this.shape_44.setTransform(817.1,224.8949);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFFFF").s().p("AkSMbIBJhqIgBgsIhSgdIgygSIADgGIA1gaIBZgqIAGgDIAghJQAuhoAZhyIAjiPIARhSIgjioICJgyICrg9IirA9IiJAyIgrAQQgDgZgIgYIgMgbQgzhngairQgYhUgFhVQgCgdAHgeQAJgkAigTQASgJAZgHIASgFQBfgVBQAzQBHAsA1BDIAPAVIAaAiQAjAuALA5IAFAWQAQBRAIAhQAQA0AdACIhZAmQAGAygCAvQgBAegjgJQAAAqgIAqIgIAzQgHA0AIAaIgLAyIgGAPIgUA4QgZBFggA6QhFCQhoB1IgHAHIgECxIgSANIgjAWIgTAKQgWAMgbABIgFAAQgjAAghgNg");
	this.shape_45.setTransform(817.1,224.8949);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f().s("#000000").ss(1,1,1).p("AhHimQgrASAAgBQgEgYgIgYIgMgbQg1hmgdisQgZhUgHhVQgCgdAHgeQAIgkAigTQASgKAZgHIASgFQBegWBRAxQBJAsA0BCIAQAUIAZAiQAkAuANA4IAFAXQAQBPAJAhQASAzAdABIhZAoQAHAxgBAwQAAAdgkgHQABApgGAqIgHAzQgGA1AJAZIgKAyIgFAPIgTA5QgXBGgeA6QhCCThkB3IgGAIIAACxIgQANIgjAXIgTALQgXANgaABQglACgkgNIBGhsIgDgsQgtgOglgNIgygRIACgGQAYgMAdgPIBXgsIAGgDIAehLQAshpAWhyIAfiQIAOhTIgnioQBCgZBGgbICphB");
	this.shape_46.setTransform(818.8,225.1062);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFFFF").s().p("AkBMfIBGhsIgCgsIhSgbIgzgRIADgGIA1gbIBXgsIAGgDIAehLQAshpAVhyIAgiQIAOhTIgnioICIg0ICphBIipBBIiIA0IgsARQgDgYgIgYIgMgbQg1hmgdisQgZhUgHhVQgCgdAGgeQAJgkAhgTQASgKAagHIASgFQBegWBQAxQBKAsA0BCIAPAUIAaAiQAkAuAMA4IAGAXQAQBPAJAhQASAzAdABIhZAoQAHAxgBAwQAAAdgkgHQABApgHAqIgGAzQgGA1AJAZIgKAyIgFAPIgTA5QgXBGgeA6QhCCThkB3IgGAIIAACxIgQANIgkAXIgSALQgXANgaABIgIABQghAAghgMg");
	this.shape_47.setTransform(818.8,225.1062);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f().s("#000000").ss(1,1,1).p("AhQinQgqASgBgBQgEgYgJgYIgNgbQg3hkgfitQgbhTgHhWQgDgdAHgeQAIgkAhgTQASgLAZgHIASgFQBegYBRAxQBJArA2BBIAPAUIAbAiQAlAsAMA5IAGAWQASBQAIAfQATAzAdgBIhYAqQAJAxgBAwQABAcgkgGQABApgFAqQgBAZgEAaQgFA1AKAYQgDAagGAZIgEAPIgSA6QgVBGgcA7Qg9CUhhB7IgGAHIAFCyIgQANIgiAYIgSAMQgXANgaACQglADglgMIBDhuIgEgsQgtgNgmgLQgbgJgXgHIACgGQAYgNAcgPIBWgvIAFgDIAdhMQAohpATh0QANhGAOhLQAHgnAFgsIgrinQBBgbBGgdICnhE");
	this.shape_48.setTransform(820.525,225.2818);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFFFF").s().p("AjvMjIBDhuIgEgsIhTgYIgygQIACgGIA0gcIBWgvIAFgDIAdhMQAohpATh0IAbiRQAHgnAFgsIgrinICHg4ICnhEIinBEIiHA4IgrARQgEgYgJgYIgNgbQg3hkgfitQgbhTgHhWQgDgdAHgeQAIgkAhgTQASgLAZgHIASgFQBegYBRAxQBJArA2BBIAPAUIAbAiQAlAsAMA5IAGAWQASBQAIAfQATAzAdgBIhYAqQAJAxgBAwQABAcgkgGQABApgFAqQgBAZgEAaQgFA1AKAYQgDAagGAZIgEAPIgSA6QgVBGgcA7Qg9CUhhB7IgGAHIAFCyIgQANIgiAYIgSAMQgXANgaACIgOABQgeAAgegKg");
	this.shape_49.setTransform(820.525,225.2818);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f().s("#000000").ss(1,1,1).p("AhZipQgpATgBAAQgFgZgJgXIgOgbQgdgxgVhVQgWhMgSg/QgchTgJhVQgDgdAGgeQAIglAhgUQARgKAZgIIASgFQBdgZBTAvQBKAqA2BBIAQATIAbAiQAlAsAOA4IAFAXQAUBPAIAeQATAzAegEIhXAsQAJAxABAwQABAdglgGQADApgEAqIgEAzQgDA1ALAYIgIAzIgEAPIgQA6QgSBHgbA8Qg5CWheB9IgGAIIALCxIgRANIghAaIgSALQgWAPgaACQglAEglgLIBAhwIgFgrIhUgWQgbgIgYgHIACgGQAYgNAcgRIBUgxIAFgDIAbhMQAlhrAQh0QAMhHALhKIAJhTIgvioQBBgcBFgeQBQgjBWgm");
	this.shape_50.setTransform(822.225,225.408);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFFFFF").s().p("AjdMmIBAhwIgFgrIhUgWIgzgPIACgGIA0geIBUgxIAFgDIAbhMQAlhrAQh0QAMhHALhKIAJhTIgvioICGg6ICmhJIimBJIiGA6IgqATQgFgZgJgXIgOgbQgdgxgVhVIgoiLQgchTgJhVQgDgdAGgeQAIglAhgUQARgKAZgIIASgFQBdgZBTAvQBKAqA2BBIAQATIAbAiQAlAsAOA4IAFAXQAUBPAIAeQATAzAegEIhXAsQAJAxABAwQABAdglgGQADApgEAqIgEAzQgDA1ALAYIgIAzIgEAPIgQA6QgSBHgbA8Qg5CWheB9IgGAIIALCxIgRANIghAaIgSALQgWAPgaACIgUABQgbAAgbgIg");
	this.shape_51.setTransform(822.225,225.408);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f().s("#000000").ss(1,1,1).p("AhXiqQgqAUAAAAQgFgZgLgXIgNgaQgegxgXhVQgYhNgTg+QgdhTgKhVQgDgdAGgeQAHgkAggVQASgLAZgIIASgFQBcgbBUAvQBKAoA3BAIAQAUIAbAhQAnAsAOA4IAGAWQAUBPAJAdQAUAzAdgGIhVAuQAKAwACAwQABAeglgHQAEAqgDApIgDA0QgCA1AMAXIgGAzIgDAQIgPA6QgRBIgYA8Qg1CXhbCAIgFAIIAPCxIgQAOIggAaIgSAMQgWAPgaADQgkAGgmgLIA9hxIgGgrIhUgUIg0gNIACgGQAXgPAcgRIBSgzQAEgCACgCIAYhMQAihtANh0QAKhGAJhMIAHhSIgzioICEg9QBPglBWgn");
	this.shape_52.setTransform(822.9355,225.4986);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFFFFF").s().p("AjBMpIA9hxIgGgrIhUgUIg0gNIACgGIAzggIBSgzIAGgEIAYhMQAihtANh0QAKhGAJhMIAHhSIgzioICEg9IClhMIilBMIiEA9IgqAUQgFgZgLgXIgNgaQgegxgXhVIgriLQgdhTgKhVQgDgdAGgeQAHgkAggVQASgLAZgIIASgFQBcgbBUAvQBKAoA3BAIAQAUIAbAhQAnAsAOA4IAGAWIAdBsQAUAzAdgGIhVAuQAKAwACAwQABAeglgHQAEAqgDApIgDA0QgCA1AMAXIgGAzIgDAQIgPA6QgRBIgYA8Qg1CXhbCAIgFAIIAPCxIgQAOIggAaIgSAMQgWAPgaADQgMACgNAAQgYAAgZgHg");
	this.shape_53.setTransform(822.9355,225.4986);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f().s("#000000").ss(1,1,1).p("AhRirQgpAVAAgBQgGgYgLgXIgOgaQgfgwgZhVQgZhNgTg/QgehSgLhVQgFgdAGgeQAHgkAggVQARgLAZgJIASgFQBcgcBVAtQBKAoA4A/IAQATIAcAhQAnAsAPA3IAGAXQAVBPAJAbQAVAyAegHIhVAvQALAxADAwQADAcgngFQAGAqgDApQABAZgCAbQgBA2ANAVIgEAzIgDAQIgNA6QgPBIgXA+QgxCYhXCDIgGAIIAUCwIgPAOIgfAcIgRAMQgWAPgZAFQglAGglgJIA5hzIgHgrIhVgSQgcgGgYgFIACgHQAWgPAcgRIBRg2QADgDACgBIAWhNQAghtAJh1QAHhGAHhMQAEgnABgsIg3inICDhAICjhQ");
	this.shape_54.setTransform(823.1487,225.5484);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FFFFFF").s().p("AifMsIA5hzIgHgrIhVgSIg0gLIACgHIAyggIBRg2IAFgEIAWhNQAghtAJh1IAOiSQAEgnABgsIg3inICDhAICjhQIijBQIiDBAIgpAUQgGgYgLgXIgOgaQgfgwgZhVIgsiMQgehSgLhVQgFgdAGgeQAHgkAggVQARgLAZgJIASgFQBcgcBVAtQBKAoA4A/IAQATIAcAhQAnAsAPA3IAGAXQAVBPAJAbQAVAyAegHIhVAvQALAxADAwQADAcgngFQAGAqgDApQABAZgCAbQgBA2ANAVIgEAzIgDAQIgNA6QgPBIgXA+QgxCYhXCDIgGAIIAUCwIgPAOIgfAcIgRAMQgWAPgZAFQgPACgPAAQgWAAgWgFg");
	this.shape_55.setTransform(823.1487,225.5484);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f().s("#000000").ss(1,1,1).p("AhKisQgpAVAAAAQgHgYgLgXIgPgZQgggwgahVQgahNgVg/QgehSgNhUQgFgdAFgeQAHgmAggUQARgLAYgKIASgFQBdgdBUAsQBLAmA5A/IARATIAcAgQAnArAQA4IAGAWQAXBPAIAaQAWAxAegJIhUAyQAMAwAEAwQADAcgmgEQAGApgBApQABAagBAaQAAA2AOAUIgDA0IgDAPIgLA7QgMBJgWA+QgtCahTCFIgGAIIAaCvIgPAPIgfAcIgQAOQgVAQgaAEQgkAIgmgJIA2h0IgIgrQgvgIgngHQgcgGgYgEIACgHQAWgPAbgTIBPg4IAGgEIAThNQAdhuAGh1QAFhHAFhMIADhTIg7imQA+ghBDgiIChhT");
	this.shape_56.setTransform(823.3434,225.5748);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFFF").s().p("Ah+MtIA2h0IgIgrIhWgPIg0gKIACgHIAxgiIBPg4IAGgEIAThNQAdhuAGh1IAKiTIADhTIg7imICBhDIChhTIihBTIiBBDIgpAVQgHgYgLgXIgPgZQgggwgahVIgviMQgehSgNhUQgFgdAFgeQAHgmAggUQARgLAYgKIASgFQBdgdBUAsQBLAmA5A/IARATIAcAgQAnArAQA4IAGAWQAXBPAIAaQAWAxAegJIhUAyQAMAwAEAwQADAcgmgEQAGApgBApQABAagBAaQAAA2AOAUIgDA0IgDAPIgLA7QgMBJgWA+QgtCahTCFIgGAIIAaCvIgPAPIgfAcIgQAOQgVAQgaAEQgRAEgRAAQgUAAgUgFg");
	this.shape_57.setTransform(823.3434,225.5748);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f().s("#000000").ss(1,1,1).p("AhEitQgoAWgBAAQgGgYgMgWIgQgaQghgvgbhVQgchNgVg/QghhRgNhVQgFgcAFgfQAGgkAfgWQASgLAYgKIASgGQBbgeBWArQBLAlA6A+IARATIAcAgQAoArARA2IAHAXQAXBOAIAZQAYAxAdgLIhTA0QAOAvAEAwQAEAdgngEQAHAoAAAqQACAZgBAbQACA2APAUIgCAzIgCAPIgJA8QgLBJgUA+QgoCbhQCHIgFAJIAeCuIgPAQQgPAQgPANIgQANQgVARgYAFQglAJgmgHIAzh3IgJgqQgvgHgngGQgcgFgYgEIABgGIAwgkIBOg6IAFgEIAShOQAZhvADh0QAEhHAChMQABgogBgrIg/imQA+giBCgkICfhW");
	this.shape_58.setTransform(823.5434,225.5624);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFFFF").s().p("AhdMvIAzh3IgJgqIhWgNIg0gJIABgGIAwgkIBOg6IAFgEIAShOQAZhvADh0QAEhHAChMQABgogBgrIg/imICAhGICfhWIifBWIiABGIgpAWQgGgYgMgWIgQgaQghgvgbhVIgxiMQghhRgNhVQgFgcAFgfQAGgkAfgWQASgLAYgKIASgGQBbgeBWArQBLAlA6A+IARATIAcAgQAoArARA2IAHAXIAfBnQAYAxAdgLIhTA0QAOAvAEAwQAEAdgngEQAHAoAAAqQACAZgBAbQACA2APAUIgCAzIgCAPIgJA8QgLBJgUA+QgoCbhQCHIgFAJIAeCuIgPAQQgPAQgPANIgQANQgVARgYAFQgUAFgVAAQgRAAgRgDg");
	this.shape_59.setTransform(823.5434,225.5624);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f().s("#000000").ss(1,1,1).p("Ag+itQgoAXAAAAQgIgXgMgXIgQgZQgigugdhWQgdhNgWg/QghhRgPhUQgFgdAEgeQAFglAggWQAQgMAZgJIASgGQBbggBWAqQBLAkA7A9IARATIAeAgQAoApARA3IAHAWQAZBOAIAYQAYAxAdgNIhRA1QAOAwAGAvQAEAdgogEQAJAqABApQACAZAAAaQAEA2APAUQACAYgCAbIgCAPIgIA8QgJBJgRA/QgkCchMCJIgFAJIAjCuIgPAPIgdAeIgQAOQgUASgZAGQgkAJgmgGIAwh4IgLgqQgvgGgngFQgcgDgYgEIABgGIAvglIBMg8IAFgEIAQhPQAVhvgBh1QAChHABhMQAAgogDgrIhCilIB+hJICeha");
	this.shape_60.setTransform(823.7611,225.495);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFFFF").s().p("Ag8MwIAwh4IgLgqIhWgLIg0gHIABgGIAvglIBMg8IAFgEIAQhPQAVhvgBh1IADiTQAAgogDgrIhCilIB+hJICehaIieBaIh+BJIgoAXQgIgXgMgXIgQgZQgigugdhWQgdhNgWg/QghhRgPhUQgFgdAEgeQAFglAggWQAQgMAZgJIASgGQBbggBWAqQBLAkA7A9IARATIAeAgQAoApARA3IAHAWIAhBmQAYAxAdgNIhRA1QAOAwAGAvQAEAdgogEQAJAqABApQACAZAAAaQAEA2APAUQACAYgCAbIgCAPIgIA8QgJBJgRA/QgkCchMCJIgFAJIAjCuIgPAPIgdAeIgQAOQgUASgZAGQgVAFgWAAQgPAAgQgCg");
	this.shape_61.setTransform(823.7611,225.495);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f().s("#000000").ss(1,1,1).p("Ag3iuQgnAYgBAAQgIgYgMgVIgRgZQgjgugfhWQgehNgXg+QgihQgQhUQgFgdADgeQAFgmAfgWQAQgMAZgKIARgGQBbggBXAoQBMAjA8A8IARASIAeAgQAoApASA3IAIAWQAZBNAIAXQAZAwAdgOIhQA3Ag3iuQA7gkBCgnQBKgtBRgwQAQAuAGAwQAGAdgpgDQAJAoACAqIAEAzQAEA2ARATIABAyIgBAQIgGA8QgHBJgQA/QgfCehJCLIgFAJIAoCtIgOAQIgcAeIgQAPQgUARgZAHQgkALglgFIAsh5IgMgqIhVgIIg1gGIABgGQAUgSAZgUIBLg/QADgDACgBIAMhPQAUhxgEh0QgBhHgBhMIgFhTg");
	this.shape_62.setTransform(823.9279,225.4195);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFFFFF").s().p("AgaMwIAsh5IgMgqIhVgIIg1gGIABgGIAtgmIBLg/IAFgEIAMhPQAUhxgEh0IgCiTIgFhTIhGikIB9hLICbhdIibBdIh9BLIgoAYQgIgYgMgVIgRgZQgjgugfhWIg1iLQgihQgQhUQgFgdADgeQAFgmAfgWQAQgMAZgKIARgGQBbggBXAoQBMAjA8A8IARASIAeAgQAoApASA3IAIAWIAhBkQAZAwAdgOIhQA3QAQAuAGAwQAGAdgpgDQAJAoACAqIAEAzQAEA2ARATIABAyIgBAQIgGA8QgHBJgQA/QgfCehJCLIgFAJIAoCtIgOAQIgcAeIgQAPQgUARgZAHQgYAHgYAAQgNAAgMgBg");
	this.shape_63.setTransform(823.9279,225.4195);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f().s("#000000").ss(1,1,1).p("AhSioQgpAVgBgBQgGgYgKgXIgPgaQgegwgZhWQgYhNgTg/QgehTgLhVQgDgdAFgeQAHgkAhgVQARgLAZgIIASgFQBdgbBTAtQBKApA4A/IAQAUIAcAhQAmArAPA4IAGAWQAVBPAHAbQAVAyAegIIhVAvQAMAwADAwQACAegmgGQAGAqgDApQAAAagBAaQgCA2ANAWQAAAZgFAaIgDAPIgNA7QgPBIgYA/Qg0CXheCBIgGAJIAKCxIgPAOIgiAZIgRAMQgXAOgZADQgmAEgkgLIA/hwIgFgsIhTgWQgcgHgYgHIACgGQAYgOAcgQIBUgxIAFgDIAZhMQAjhtANhzQAJhGAGhLIAGhSIg3inICDhAICihQ");
	this.shape_64.setTransform(823.0319,225.3006);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FFFFFF").s().p("Ai7MmIA/hwIgFgsIhTgWIg0gOIACgGIA0geIBUgxIAFgDIAZhMQAjhtANhzQAJhGAGhLIAGhSIg3inICDhAICihQIiiBQIiDBAIgqAUQgGgYgKgXIgPgaQgegwgZhWIgriMQgehTgLhVQgDgdAFgeQAHgkAhgVQARgLAZgIIASgFQBdgbBTAtQBKApA4A/IAQAUIAcAhQAmArAPA4IAGAWIAcBqQAVAyAegIIhVAvQAMAwADAwQACAegmgGQAGAqgDApIgBA0QgCA2ANAWQAAAZgFAaIgDAPIgNA7QgPBIgYA/Qg0CXheCBIgGAJIAKCxIgPAOIgiAZIgRAMQgXAOgZADIgUABQgcAAgagIg");
	this.shape_65.setTransform(823.0319,225.3006);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f().s("#000000").ss(1,1,1).p("Ag5icQgrARAAAAQgEgYgIgYIgMgcQgbgygShWQgThNgPhAQgZhUgFhVQgCgeAHgdQAKgkAhgSQASgKAagHIASgEQBegVBQAyQBIAtA0BDIAPAUIAZAjQAkAuALA5IAFAWQAQBRAHAeQARA0AegDIhZApQAHAxgBAvQAAAegjgHQAAAqgGApQgCAZgFAaQgGA1AIAaIgLAyIgFAPIgUA5QgYBGgfA9QhHCPhzBzIgIAIIgSCwIgTALQgSAMgTAIIgTAJQgYAKgagCQgmgCgigRIBRhkIACgrIhPgkIgwgWIADgGIA4gVIBbgiIAFgDIAjhHQAzhmAdhvQAThFANhIIAPhSIgminQBBgZBHgcICphA");
	this.shape_66.setTransform(816.875,224.3264);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FFFFFF").s().p("AjcMiQgmgCgigRIBRhkIACgrIhPgkIgwgWIADgGIA4gVIBbgiIAFgDIAjhHQAzhmAdhvQAThFANhIIAPhSIgminICIg1ICphAIipBAIiIA1IgrARQgEgYgIgYIgMgcQgbgygShWIgiiNQgZhUgFhVQgCgeAHgdQAKgkAhgSQASgKAagHIASgEQBegVBQAyQBIAtA0BDIAPAUIAZAjQAkAuALA5IAFAWIAXBvQARA0AegDIhZApQAHAxgBAvQAAAegjgHQAAAqgGApQgCAZgFAaQgGA1AIAaIgLAyIgFAPIgUA5QgYBGgfA9QhHCPhzBzIgIAIIgSCwIgTALQgSAMgTAIIgTAJQgVAIgXAAIgGAAg");
	this.shape_67.setTransform(816.875,224.3264);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f().s("#000000").ss(1,1,1).p("AgTiKQgrAOgBgBQgCgYgGgZIgKgcQgshqgPisQgThVAAhWQAAgdAJgdQAMgjAigRQATgJAagFIASgDQBegPBOA3QBGAyAvBGIAOAVIAXAkQAgAwAIA5IADAXQALBRAGAiQAOA1AcAEIhcAgQADAygFAwQgCAcghgHQgDAqgLAoIgMAyQgMA1ADAcQgGAYgLAYIgGAPIgbA1QggBDgnA6QhaCFiFBiIgJAHIgwCrIgTAIIgoANIgVAFQgZAGgagFQgkgIgfgXIBghVIAJgrQgngaghgWQgXgQgUgOIAEgFQAagFAggHIBfgSIAGgBIAshBQBCheAshoQAbhCAVhGIAYhQIgWimICNgoQBTgZBaga");
	this.shape_68.setTransform(809.425,222.4873);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FFFFFF").s().p("Ak1MMQgkgIgfgXIBghVIAJgrIhIgwIgrgeIAEgFIA6gMIBfgSIAGgBIAshBQBCheAshoQAbhCAVhGIAYhQIgWimICNgoICtgzIitAzIiNAoIgsANQgCgYgGgZIgKgcQgshqgPisQgThVAAhWQAAgdAJgdQAMgjAigRQATgJAagFIASgDQBegPBOA3QBGAyAvBGIAOAVIAXAkQAgAwAIA5IADAXQALBRAGAiQAOA1AcAEIhcAgQADAygFAwQgCAcghgHQgDAqgLAoIgMAyQgMA1ADAcQgGAYgLAYIgGAPIgbA1QggBDgnA6QhaCFiFBiIgJAHIgwCrIgTAIIgoANIgVAFQgNADgNAAQgNAAgMgCg");
	this.shape_69.setTransform(809.425,222.4873);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f().s("#000000").ss(1,1,1).p("AAchyQgtAKAAgBQABgYgEgZIgIgdQgjhtgEioQgPhXAGhVQABgdALgdQAOgjAkgOQASgHAagEIASgCQBhgJBJA8QBDA2ArBIIANAWIAUAmQAeAyAEA5IACAYQAGBRAEAmQAKA2AaAKIheAYQgBAygKAvQgFAcgdgIQgIApgPAnQgHAYgKAZQgRA0gCAdIgXAuIgJANIggAzQgnA+gwA3QhqB4iWBNIgLAGIhKChIgVAFIgpAGIgWACQgaACgYgKQgjgOgbgbIBthEIARgpIhAg7IgmglIAFgFIA7gCIBhgBIAGgBQAcgcAZgdQBPhTA6hhQAjg9AbhDIAihNIgGijICQgcQBVgRBcgS");
	this.shape_70.setTransform(801.15,219.7953);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFFFF").s().p("Al8LqQgjgOgbgbIBthEIAQgpIg/g7IgnglIAGgFIA6gCIBhgBIAGgBQAcgcAagdQBOhTA6hhQAkg9AahDIAihNIgGijICPgcICygjIiyAjIiPAcIgtAJQABgYgEgZIgIgdQgjhtgFioQgOhXAGhVQABgdAMgdQANgjAkgOQASgHAagEIASgCQBggJBKA8QBDA2ArBIIANAWIAUAmQAeAyAEA5IACAYQAFBRAFAmQAKA2AaAKIheAYQgBAygKAvQgFAcgdgIQgIApgPAnQgIAYgKAZQgRA0gCAdIgWAuIgIANIghAzQgoA+gvA3QhqB4iVBNIgLAGIhLChIgVAFIgpAGIgWACIgGAAQgXAAgUgIg");
	this.shape_71.setTransform(801.15,219.7953);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f().s("#000000").ss(1,1,1).p("ABLhVQgtAFgBAAQADgYgCgaIgFgdQgZhwAFijQgHhYAJhUQAEgdAMgcQAQgiAkgMQAUgGAagCIASgBQBhgDBGBAQA/A5AnBMIAKAXIATAmQAbA0AAA6IAAAXQABBSADApQAFA3AYAPIhgARABLhVICSgQIC0gTQgGAxgNAuQgIAbgagIQgNAogSAmIgXAvQgXAygHAdQgMAXgQAVIgKAMIgmAuQgvA5g2AyQh5BpijA3IgMAFIhkCSIgVABIgqAAIgWgCQgagDgWgNQgggUgWgfIB3gxIAWgmQgdglgXgfIgggrIAGgEIA7AIQA3AHAnAHQAEABADAAQAggYAdgZQBZhHBHhWQArg5Ahg+QAVghAWgng");
	this.shape_72.setTransform(792.85,216.391);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFFFFF").s().p("Al0LPIgVgCQgagDgXgNQgfgUgXgfIB3gxIAWgmIg0hEIgfgrIAFgEIA7AIQA3AHAoAHIAGABQAggYAcgZQBahHBHhWQArg5Ahg+QAVghAWgnIAIifICSgQIC0gTIi0ATIiSAQIguAFQADgYgCgaIgFgdQgZhwAEijQgGhYAIhUQAFgdALgcQAQgiAlgMQATgGAagCIATgBQBhgDBGBAQA/A5AnBMIAKAXIATAmQAbA0AAA6IAAAXQABBSADApQAFA3AYAPIhgARQgGAxgNAuQgIAbgbgIQgMAogSAmIgXAvQgXAygHAdQgMAXgQAVIgKAMIgmAuQgvA5g3AyQh4BpijA3IgMAFIhkCSIgVABg");
	this.shape_73.setTransform(792.85,216.391);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f().s("#000000").ss(1,1,1).p("AB1g4QguACAAAAQAFgZAAgZIgCgeQgQhyAOieQgDhXAPhUQAGgdAOgbQASghAlgJQAUgFAagBIATABQBhACBBBFQA8A9AhBOIAKAXIAQAoQAXA1gDA6IgBAXQgEBSAAAtQABA3AVAVIhhAHAB1g4ICTgDIC1gEQgKAxgRAsQgLAbgYgJQgRAngWAlIgbAtQgcAvgNAdIghAoIgLALIgsApQg1Azg+AtQiEBYitAeIgNADIh7CAIgVgDQgVgDgUgEIgVgFQgagHgTgRQgcgYgRgjIB9gdIAdghQgXgqgSgjIgYgvIAGgDIA5ASQA0AQAmAOIAHABQAjgSAfgVQBjg5BShLQAygyAng6IAzhDg");
	this.shape_74.setTransform(785.175,212.625);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FFFFFF").s().p("AmFKnQgVgDgUgEIgVgFQgagHgTgRQgcgYgRgjIB9gdIAdghIgphNIgYgvIAGgDIA5ASQA0AQAmAOIAHABQAjgSAfgVQBjg5BShLQAygyAng6IAzhDIAWiaICTgDIC1gEIi1AEIiTADIguACQAFgZAAgZIgCgeQgQhyAOieQgDhXAPhUQAGgdAOgbQASghAlgJQAUgFAagBIATABQBhACBBBFQA8A9AhBOIAKAXIAQAoQAXA1gDA6IgBAXQgEBSAAAtQABA3AVAVIhhAHQgKAxgRAsQgLAbgYgJQgRAngWAlIgbAtQgcAvgNAdIghAoIgLALIgsApQg1Azg+AtQiEBYitAeIgNADIh7CAg");
	this.shape_75.setTransform(785.175,212.625);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f().s("#000000").ss(1,1,1).p("ACYgVQgugCAAgBQAHgYACgZIABgeQgGhyAWiZQAChXAVhTQAHgdAQgaQAUgfAlgIQAVgDAaABIASABQBhAJA9BJQA4BAAdBQIAIAYIANAoQAUA3gGA5IgDAXQgJBRgEAxQgDA3ASAZIhiAAQgNAvgWArQgMAagXgIQgVAmgaAhQgOAVgRAVQghAtgTAcQgRATgUAQIgNAKIgwAkQg6AshEAmQiQBFiyAEIgOABIiOBqIgUgGIgogOIgUgIQgYgLgQgUQgYgdgLglICBgIIAhgcIgbhSIgQgyIAGgCIA1AaQAyAZAiAUQAEACACAAQAmgMAhgRQBqgqBbg9QA4grAsg2QAegbAdghIAjiTICTAKIC0AL");
	this.shape_76.setTransform(778.2956,208.1139);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFFFFF").s().p("Am7J3IgogOIgUgIQgYgLgQgUQgYgdgLglICBgIIAhgcIgbhSIgQgyIAGgCIA1AaQAyAZAiAUIAGACQAmgMAhgRQBqgqBbg9QA4grAsg2QAegbAdghIAjiTICTAKIC0ALIi0gLIiTgKIgugDQAHgYACgZIABgeQgGhyAWiZQAChXAVhTQAHgdAQgaQAUgfAlgIQAVgDAaABIASABQBhAJA9BJQA4BAAdBQIAIAYIANAoQAUA3gGA5IgDAXQgJBRgEAxQgDA3ASAZIhiAAQgNAvgWArQgMAagXgIQgVAmgaAhQgOAVgRAVQghAtgTAcQgRATgUAQIgNAKIgwAkQg6AshEAmQiQBFiyAEIgOABIiOBqg");
	this.shape_77.setTransform(778.2956,208.1139);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f().s("#000000").ss(1,1,1).p("ACrARQgugGAAgBQAJgWAFgZIADgdQAEhzAdiTQAIhXAahRQAIgdASgYQAVgfAngFQAUgCAaADIATACQBfAPA5BMQAzBEAYBRIAHAZIALApQAQA4gKA5IgDAXQgPBQgHA0QgHA2ANAeIhhgJQgSAugZApQgOAZgWgHQgYAjgeAfQgQATgUAUQglAogYAbIgpAfIgOAIIg0AeQg/AlhKAdQiXAyi0gXIgPgBIidBRIgTgJIglgUIgSgMQgWgPgNgWQgSghgFglICAANIAlgWIgNhWIgIg0IAHgBQAVAQAbATQAtAgAeAaQADACACABQAngGAjgMQBvgaBigwQA+giAxgxIBBg1IAviNICRAWQBWANBdAP");
	this.shape_78.setTransform(773.1173,202.9056);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#FFFFFF").s().p("An1JBIglgUIgSgMQgWgPgNgWQgSghgFglICAANIAlgWIgNhWIgIg0IAHgBIAwAjQAtAgAeAaIAFADQAngGAjgMQBvgaBigwQA+giAxgxIBBg1IAviNICRAWICzAcIizgcIiRgWIgugHQAJgWAFgZIADgdQAEhzAdiTQAIhXAahRQAIgdASgYQAVgfAngFQAUgCAaADIATACQBfAPA5BMQAzBEAYBRIAHAZIALApQAQA4gKA5IgDAXQgPBQgHA0QgHA2ANAeIhhgJQgSAugZApQgOAZgWgHQgYAjgeAfQgQATgUAUIg9BDIgpAfIgOAIIg0AeQg/AlhKAdQiXAyi0gXIgPgBIidBRg");
	this.shape_79.setTransform(773.1173,202.9056);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f().s("#000000").ss(1,1,1).p("AC2A9QgtgKAAgBQALgWAGgZIAGgcQANhxAliOQANhWAfhQQAKgbATgYQAYgdAmgDQAVgBAaAEIASAEQBeAVA0BQQAvBGATBTIAFAZIAJAqQANA4gOA4IgFAXQgTBOgMA3QgLA2AIAiIhggRQgVAtgdAmQgRAYgUgGQgcAgggAcIgoAjQgpAlgeAXIgtAaIgOAGIg3AYQhEAehNAVQidAciygyIgPgDIioA2IgSgMIghgaIgPgOQgUgTgJgYQgNgjACgmIB8AiIApgQQAAgwAAgnIABg1IAHABQATATAXAXQAnAnAZAfIAEAEQAoAAAkgIQBygJBmggQBCgbA1grIBHgsIA6iFICOAiQBVAVBbAW");
	this.shape_80.setTransform(768.856,197.0813);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#FFFFFF").s().p("AopIGIghgaIgPgOQgUgTgJgYQgNgjACgmIB8AiIApgQIAAhXIABg1IAHABIAqAqQAnAnAZAfIAEAEQAoAAAkgIQBygJBmggQBCgbA1grIBHgsIA6iFICOAiICwArIiwgrIiOgiIgtgLQALgWAGgZIAGgcQANhxAliOQANhWAfhQQAKgbATgYQAYgdAmgDQAVgBAaAEIASAEQBeAVA0BQQAvBGATBTIAFAZIAJAqQANA4gOA4IgFAXIgfCFQgLA2AIAiIhggRQgVAtgdAmQgRAYgUgGQgcAgggAcIgoAjQgpAlgeAXIgtAaIgOAGIg3AYQhEAehNAVQidAciygyIgPgDIioA2g");
	this.shape_81.setTransform(768.856,197.0813);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f().s("#000000").ss(1,1,1).p("AC6BRQgrgOAAAAQANgWAIgYIAIgbQAYhxAqiGQAShWAkhNQAMgaAVgXQAZgcAmAAQAVAAAZAGIASAFQBdAaAvBTQArBJAOBUIADAZIAGArQAJA5gQA3IgHAWQgYBNgQA6QgPA1ACAlIhegZQgaAqgfAkQgTAWgUgFQgeAegkAYIgrAfQgtAhgiATIgwAVIgPAEIg6ARQhGAWhRALQifAIirhOIgPgFIiwAZIgPgOIgcggIgNgQQgQgVgFgaQgHgkAHgmIB1A2IArgJIAPhVIAKg0IAGABIAiAxQAhAtATAiIAEAFQAnAGAkgDQByAHBpgQQBFgSA4gmIBMgjIBDh8QBDAXBJAYICrA6");
	this.shape_82.setTransform(765.3773,193.3312);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#FFFFFF").s().p("AmFGnIgPgFIiwAZIgPgOIgcggIgNgQQgQgVgFgaQgHgkAHgmIB1A2IArgJIAPhVIAKg0IAGABIAiAxQAhAtATAiIAEAFQAnAGAkgDQByAHBpgQQBFgSA4gmIBMgjIBDh8ICMAvICrA6Iirg6IiMgvIgrgOQANgWAIgYIAIgbQAYhxAqiGQAShWAkhNQAMgaAVgXQAZgcAmAAQAVAAAZAGIASAFQBdAaAvBTQArBJAOBUIADAZIAGArQAJA5gQA3IgHAWQgYBNgQA6QgPA1ACAlIhegZQgaAqgfAkQgTAWgUgFQgeAegkAYIgrAfQgtAhgiATIgwAVIgPAEIg6ARQhGAWhRALIgcABQiSAAichHg");
	this.shape_83.setTransform(765.3773,193.3312);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f().s("#000000").ss(1,1,1).p("AC6BZQgrgRAAgBQAPgUAKgXIALgcQAhhsAviBQAYhUAohLQAPgaAVgVQAbgaAmACQAVABAZAIIASAGQBbAfAqBWQAlBNAJBUIACAZIADArQAGA6gUA0IgIAWQgdBNgVA7QgTA0gEAoIhbghQgeAogiAhQgUAUgUgEQgiAbgmAUQgVAOgZAMQgwAcgnAPQgYAJgZAGIgQADIg7AKQhHANhVABQifgMighpIgOgIIiygDIgMgRIgXgkIgKgSQgMgXgBgbQgBglAOgkIBqBJIAsgCIAchSIATgyIAGADIAZA2QAZAxAMAlQADADABACQAlAMAkADQBwAXBqgBQBGgIA7ggQAmgLAqgPIBMhzICGA7QBQAjBWAm");
	this.shape_84.setTransform(762.592,190.589);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FFFFFF").s().p("AmmFfIgOgIIiygDIgMgRIgXgkIgKgSQgMgXgBgbQgBglAOgkIBqBJIAsgCIAchSIATgyIAGADIAZA2QAZAxAMAlIAEAFQAlAMAkADQBwAXBqgBQBGgIA7ggQAmgLAqgPIBMhzICGA7ICmBJIimhJIiGg7IgrgSQAPgUAKgXIALgcQAhhsAviBQAYhUAohLQAPgaAVgVQAbgaAmACQAVABAZAIIASAGQBbAfAqBWQAlBNAJBUIACAZIADArQAGA6gUA0IgIAWIgyCIQgTA0gEAoIhbghQgeAogiAhQgUAUgUgEQgiAbgmAUQgVAOgZAMQgwAcgnAPQgYAJgZAGIgQADIg7AKQhHANhVABQifgMighpg");
	this.shape_85.setTransform(762.592,190.589);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f().s("#000000").ss(1,1,1).p("ACyBfQgogVAAAAQAQgUAMgVIANgbQArhqA0h5QAchTAthIQAQgaAXgTQAcgYAmAEQAVADAZAJIARAHQBZAlAkBYQAhBOAEBVIAAAaIABArQACA6gXAzIgKAVIg8CIQgXAygKAqIhYgpACyBfICBBHICfBWQggAlgmAeQgVATgVgDQgkAXgoARIgxAVQgzAXgqAKQgYAGgbACIgPABIg8ADQhJAEhWgIQibgiiSiBIgNgLIivggIgJgTIgRgmIgHgUQgIgaADgZQAGgmATggIBdBYIAsAGQAWgqATgiIAaguIAGAEIAQA5QAQA0AGAnQACAEABACQAjARAjAHQBrAnBoAPQBGABA+gaIBSgQg");
	this.shape_86.setTransform(760.5961,187.8785);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#FFFFFF").s().p("AiVG1QibgiiSiBIgNgLIivggIgJgTIgRgmIgHgUQgIgaADgZQAGgmATggIBdBYIAsAGIAphMIAaguIAGAEIAQA5QAQA0AGAnIADAGQAjARAjAHQBrAnBoAPQBGABA+gaIBSgQIBThpICBBHICfBWQggAlgmAeQgVATgVgDQgkAXgoARIgxAVQgzAXgqAKQgYAGgbACIgPABIg8ADIgwABQg1AAg6gFgAHSD8IifhWIiBhHIgogVQAQgUAMgVIANgbQArhqA0h5QAchTAthIQAQgaAXgTQAcgYAmAEQAVADAZAJIARAHQBZAlAkBYQAhBOAEBVIAAAaIABArQACA6gXAzIgKAVIg8CIQgXAygKAqgAHSD8g");
	this.shape_87.setTransform(760.5961,187.8785);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f().s("#000000").ss(1,1,1).p("ACjBeQgngZAAAAQASgRAOgVIAPgaQA0hlA4hzQAihRAxhGQARgYAYgSQAegXAmAHQAUAEAYAKIARAJQBWArAfBaQAdBQgCBVIgBAZIgCArQgCA5gbAzIgKAVIhHCGQgaAxgRArIhUgxACjBeIB6BRQBJAwBOA0QgkAignAbQgYAQgVgBQgmATgqAMQgYAJgaAHQg1ASguAEQgZADgaAAIgQgBIg7gEQhJgFhWgTQiVg2iAiYIgMgNIing8IgGgUIgKgpIgEgVQgDgaAHgYQAMgkAYgdIBNBmIAqAMIA2hDIAhgpIAFAFQADAaAEAhQAHA2gBAmIABAGQAhAXAhALQBkA2BkAeQBGAKBAgTIBTgHg");
	this.shape_88.setTransform(759.5759,185.7455);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#FFFFFF").s().p("AAkGnIgQgBIg7gEQhJgFhWgTQiVg2iAiYIgMgNIing8IgGgUIgKgpIgEgVQgDgaAHgYQAMgkAYgdIBNBmIAqAMIA2hDIAhgpIAFAFIAHA7QAHA2gBAmIABAGQAhAXAhALQBkA2BkAeQBGAKBAgTIBTgHIBZheIB6BRICXBkQgkAignAbQgYAQgVgBQgmATgqAMQgYAJgaAHQg1ASguAEQgWADgWAAIgHAAgAG0ETIiXhkIh6hRIgngZQASgRAOgVIAPgaQA0hlA4hzQAihRAxhGQARgYAYgSQAegXAmAHQAUAEAYAKIARAJQBWArAfBaQAdBQgCBVIgBAZIgCArQgCA5gbAzIgKAVIhHCGQgaAxgRArgAG0ETIAAAAg");
	this.shape_89.setTransform(759.5759,185.7455);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f().s("#000000").ss(1,1,1).p("ACMBZQgkgcAAgBQATgPARgUIARgYQA8hhA7htQAnhOA1hDQATgXAZgQQAfgVAlAJQAVAFAXAMIAQAKQBUAvAZBdQAYBRgIBVIgCAZIgFArQgFA5geAxIgMAUIhRCEQgdAugYAsIhQg4ACMBZIBzBbQBFA2BJA6QgmAggqAXQgZAOgWgBQgoAPgrAIIg0ALQg2AMgwgBIgzgEIgPgDIg7gLQhJgOhUgeQiMhIhqisIgKgPIibhXIgDgUIgDgqIAAgWQABgaALgXQARghAdgZIA7ByIAnATQAkggAcgaQAWgTASgQIAEAFQgBAbgBAgQgDA3gHAlQAAAEAAACQAdAbAfAQQBbBFBdAqQBFAUBBgNIBTADg");
	this.shape_90.setTransform(759.4157,183.8354);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFFFF").s().p("AAhGVIgzgEIgPgDIg7gLQhJgOhUgeQiMhIhqisIgKgPIibhXIgDgUIgDgqIAAgWQABgaALgXQARghAdgZIA7ByIAnATIBAg6IAogjIAEAFIgCA7QgDA3gHAlIAAAGQAdAbAfAQQBbBFBdAqQBFAUBBgNIBTADIBdhTIBzBbICOBwQgmAggqAXQgZAOgWgBQgoAPgrAIIg0ALQgwALgrAAIgLAAgAGNEkIiOhwIhzhbIgkgdQATgPARgUIARgYQA8hhA7htQAnhOA1hDQATgXAZgQQAfgVAlAJQAVAFAXAMIAQAKQBUAvAZBdQAYBRgIBVIgCAZIgFArQgFA5geAxIgMAUIhRCEQgdAugYAsgAGNEkIAAAAg");
	this.shape_91.setTransform(759.4157,183.8354);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f().s("#000000").ss(1,1,1).p("ABzBRQgigfAAgBQAVgOASgSIATgVQBFhcA9hnQArhMA6g/QAUgWAagPQAhgSAkALQAUAGAWAOIAQAKQBRA0ATBeQASBUgMBTIgEAZIgHApQgJA6ghAvIgNATIhcCCIg/BYIhLg/QgoAbgsAUQgaAMgYAAQgpAKgsAEIg1AGQg3AHgwgJQgagDgZgHIgPgEIg5gTQhHgVhRgpQiChchQi7IgIgRIiKhvIAAgVIAEgqIADgVQAGgaAOgVQAXgeAggUIAoB7IAjAZQAogaAhgVIAtgcIADAGQgFAagHAgQgLA2gPAjQAAAEAAADQAYAfAdATQBQBQBVA4QBBAcBCgGQAnAHArAGIBhhJQA0AwA3A1ICDB8");
	this.shape_92.setTransform(759.765,182.048);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#FFFFFF").s().p("AgWF/QgagDgZgHIgPgEIg5gTQhHgVhRgpQiChchQi7IgIgRIiKhvIAAgVIAEgqIADgVQAGgaAOgVQAXgeAggUIAoB7IAjAZIBJgvIAtgcIADAGIgMA6QgLA2gPAjIAAAHQAYAfAdATQBQBQBVA4QBBAcBCgGQAnAHArAGIBhhJIBrBlICDB8IiDh8IhrhlIgiggQAVgOASgSIATgVQBFhcA9hnQArhMA6g/QAUgWAagPQAhgSAkALQAUAGAWAOIAQAKQBRA0ATBeQASBUgMBTIgEAZIgHApQgJA6ghAvIgNATIhcCCIg/BYIhLg/QgoAbgsAUQgaAMgYAAQgpAKgsAEIg1AGQgYADgXAAQgeAAgagFg");
	this.shape_93.setTransform(759.765,182.048);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f().s("#000000").ss(1,1,1).p("ABWBNQgfgiABgBQAWgMASgQIAWgUQBMhWA/hhQAwhJA+g7QAVgUAbgOQAhgRAkAPQAUAGAVAPIAPALQBOA6ANBfQANBUgRBTIgGAXIgKAqQgMA5gkAuIgOARIhmB/IhKBUIhFhFQgrAYgtAQQgbAKgZgBQgrAGgrAAIg2AAQg2AAgygPQgZgGgZgJIgOgGIg3gZQhDgehNg0Qh0hrg1jIIgGgTIh2iFIAFgUQAEgVAGgUIAHgUQAJgZASgSQAbgaAkgPIATCAIAeAfIBQgjIAxgUIACAGQgKAZgMAeQgUA0gUAgIgBAGQATAjAZAXQBEBaBLBDQA8AmBDgBIBRAXIBig/IBiBuQA6BBA+BG");
	this.shape_94.setTransform(760.677,179.7);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#FFFFFF").s().p("AEwFCQgrAYgtAPQgbALgZgBQgrAGgrAAIg2AAQg2AAgygPQgZgGgZgKIgOgFIg3gZQhDgehNg0Qh0hrg1jIIgGgTIh2iEIAFgVQAEgVAGgUIAHgUQAJgZASgSQAbgaAkgPIATCAIAeAfIBQgjIAxgUIACAHIgWA3QgUAzgUAgIgBAHQATAiAZAXQBEBaBLBEQA8AlBDgBIBRAWIBig+IBiBuIB4CHIh4iHIhihuIgegiQAWgMASgRIAWgUQBMhWA/hgQAwhKA+g7QAVgUAbgOQAhgQAkANQAUAIAVAOIAPAMQBOA5ANBfQANBUgRBTIgGAYIgKAqQgMA4gkAuIgOASIhmB+IhKBTg");
	this.shape_95.setTransform(760.677,179.7);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f().s("#000000").ss(1,1,1).p("AAzBlQgcgkABgBQAWgKAVgPIAXgTQBThOBBhbQA0hGBBg3QAXgUAcgLQAigPAjAQQATAJAUAQIAPAMQBJA+AIBgQAIBUgXBRIgHAYIgMApQgQA4gmArIgQASQg2A8g7A9IhTBPIg/hKQgtATguANQgcAHgbAAQgrACgrgFQgZgCgbgEQg4gFgygWQgXgJgYgMIgNgIIg0ggQg/glhHg+Qhlh5gXjSIgDgUIhfiWIAIgTIARgnIAKgTQANgWAVgPQAfgWAlgHIgCCAIAZAjIBUgVIA0gMIABAHIgfAzQgbAvgaAcQgCAEAAADQANAkAWAaQA2BkBABMQA3AsBCAGIBOAhIBjg1QArA5AtA9QA0BGA4BL");
	this.shape_96.setTransform(762.4438,174.45);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#FFFFFF").s().p("AD3FsQgtAUguALQgcAIgbgBQgrADgrgFQgZgCgbgEQg4gFgygXQgXgIgYgMIgNgJIg0gfQg/gmhHg+Qhlh4gXjRIgDgVIhfiVIAIgUIARgnIAKgTQANgWAVgPQAfgWAlgHIgCCAIAZAjIBUgUIA0gNIABAHIgfAzQgbAwgaAbIgCAHQANAlAWAZQA2BlBABLQA3AsBCAGIBOAhIBjg1IBYB2IBsCRIhsiRIhYh2IgbglQAWgLAVgOIAXgTQBThOBBhaQA0hHBBg3QAXgTAcgMQAigPAjARQATAIAUAQIAPAMQBJA/AIBfQAIBUgXBRIgHAYIgMApQgQA4gmArIgQASQg2A8g7A9IhTBPg");
	this.shape_97.setTransform(762.4438,174.45);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f().s("#000000").ss(1,1,1).p("AAKB4QgXgnAAAAQAWgIAWgOIAZgQQBZhHBChWQA5hCBEg0QAYgRAcgLQAkgMAhASQATAKATARIAOANQBGBDABBgQADBUgcBQIgIAYIgPAoQgTA3gpApIgRAQQg5A5hCA7QgqAjgzAmIg4hPQgvAQgvAHQgdAGgcgCQgrgCgqgKIg0gKQg3gLgwgeIgtgaIgMgKIgwglQg5gthBhIQhUiEAIjWIAAgVIhEikIAKgSQALgSAMgRIANgRQARgVAXgLQAigPAmgCIgXB+IATAnQAvgEAngCIA1gEIAAAHIgmAtQgjAqgfAYQgCACgBADQAHAmATAcQAnBsAzBUQAxAyBBANIBJApIBkgrIBOB9QAuBKAxBQ");
	this.shape_98.setTransform(764.9854,169.65);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#FFFFFF").s().p("AC3GOQgvARgvAHQgdAFgcgBQgrgCgqgKIg0gKQg3gMgwgdIgtgaIgMgKIgwglQg5gthBhIQhUiFAIjVIAAgVIhEikIAKgSQALgSAMgRIANgQQARgVAXgMQAigPAmgCIgXB+IATAnIBWgGIA1gEIAAAHIgmAtQgjAqgfAXIgDAGQAHAnATAbQAnBsAzBUQAxAyBBANIBJApIBkgsIBOB9IBfCaIhfiaIhOh9IgXgnQAWgHAWgNIAZgRQBZhGBChXQA5hCBEg0QAYgRAcgLQAkgLAhASQATAKATARIAOAMQBGBDABBgQADBUgcBQIgIAXIgPApQgTA3gpAoIgRARQg5A5hCA6QgqAkgzAmg");
	this.shape_99.setTransform(764.9854,169.65);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f().s("#000000").ss(1,1,1).p("AgiCFQgVgpAAAAQAYgHAXgKIAZgPQBfg+BDhRQA9g/BHgvQAZgRAdgIQAkgJAgATQASALASATIANANQBCBIgFBeQgCBUghBPIgKAXIgRAoQgXA1grAmIgRAPQg+A2hIA4QgtAgg5AjIgxhVQgwAMgwAEQgbADgggDQgqgGgpgOIgzgQQg2gRgugkIgpggIgLgLIgrgrQg0gzg4hQQhBiOAnjWQACgEACgRIgpitIANgQIAdgfIAPgOQAVgSAYgHQAkgLAmAFIgsB5IANAqIBWAHIA1AGIgBAGIguAmQgqAkghARQgDAEgBABQABAnAPAfQAWBwAmBZQAqA4BAATIBEAyIBkgiQAgA/AhBEIBSCh");
	this.shape_100.setTransform(768.1895,165.3444);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#FFFFFF").s().p("ABxGpQgwAMgwAEQgbADgggDQgqgGgpgOIgzgQQg2gRgugkIgpggIgLgLIgrgrQg0gzg4hQQhBiOAnjWQACgEACgRIgpitIANgQIAdgfIAPgOQAVgSAYgHQAkgLAmAFIgsB5IANAqIBWAHIA1AGIgBAGIguAmQgqAkghARIgEAFQABAnAPAfQAWBwAmBZQAqA4BAATIBEAyIBkgiIBBCDIBSChIhSihIhBiDIgVgpQAYgHAXgKIAZgPQBfg+BDhRQA9g/BHgvQAZgRAdgIQAkgJAgATQASALASATIANANQBCBIgFBeQgCBUghBPIgKAXIgRAoQgXA1grAmIgRAPQg+A2hIA4QgtAgg5Ajg");
	this.shape_101.setTransform(768.1895,165.3444);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f().s("#000000").ss(1,1,1).p("Ag/COQgSgrAAAAQAZgFAXgIIAbgNQBlg2BChMQBAg7BKgqQAagPAegGQAlgIAfAWQAQAMASATIALAPQA+BLgKBeQgIBVgmBMIgLAWIgUAmQgaA0gtAjIgTAPQhAAxhPA1QgvAdhAAeIgphYQgxAIgvgBQgdABghgFQgqgLgogSQgYgJgZgMQgzgWgrgrIglglIgKgMIglgvQgug5gvhZQgXhKAGhpQAGhiAlhQIAHgVIgMixIAQgOIAhgaIASgMQAXgNAZgEQAlgEAlALIg/BwIAFArIBUAWIAzAOIgBAGIg0AeQgvAdgkALIgFAEQgEAnALAfQAGByAXBdQAhA9A/AaIA9A5IBkgZQAaBBAcBHIBDCo");
	this.shape_102.setTransform(770.0169,161.3597);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#FFFFFF").s().p("AA6G+QgxAIgvgBQgdABghgFQgqgLgogSQgYgJgZgMQgzgWgrgrIglglIgKgMIglgvQgug5gvhZQgXhKAGhpQAGhiAlhQIAHgVIgMixIAQgOIAhgaIASgMQAXgNAZgEQAlgEAlALIg/BwIAFArIBUAWIAzAOIgBAGIg0AeQgvAdgkALIgFAEQgEAnALAfQAGByAXBdQAhA9A/AaIA9A5IBkgZIA2CIIBDCoIhDioIg2iIIgSgrQAZgFAXgIIAbgNQBlg2BChMQBAg7BKgqQAagPAegGQAlgIAfAWQAQAMASATIALAPQA+BLgKBeQgIBVgmBMIgLAWIgUAmQgaA0gtAjIgTAPQhAAxhPA1QgvAdhAAeg");
	this.shape_103.setTransform(770.0169,161.3597);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f().s("#000000").ss(1,1,1).p("AhPCSQgOgrAAgBQAZgCAYgHIAcgKQBogtBDhHQBFg4BMglQAagOAegEQAlgGAeAYQAQANAQAVIALAPQA4BNgQBfQgMBUgrBKIgNAVIgWAlQgcAzgwAgIgTANQhEAthVAxQgxAZhGAZIgihbQgwAEgwgFQgcgCgkgHQgogPgmgWIgvgaQgwgbgngyQgRgTgQgWIgIgNIgfgzQgng+gkhfQgNhMAVhqQAUhhAxhJIAKgVIASiwIASgLIAlgUIATgJQAYgKAaABQAmACAiARIhQBkIgCAsQArATAkAQIAwAWIgDAFQgZAKgeAMQgzAUgmAFIgFADQgLAlAHAhQgLByAKBeQAZBCA8AfIA2BAIBhgSQAVBEAWBJQAZBTAaBa");
	this.shape_104.setTransform(770.728,157.7906);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#FFFFFF").s().p("AAPHMQgwAEgwgFQgcgCgkgHQgogPgmgWIgvgaQgwgbgngyQgRgTgQgWIgIgNIgfgzQgng+gkhfQgNhMAVhqQAUhhAxhJIAKgVIASiwIASgLIAlgUIATgJQAYgKAaABQAmACAiARIhQBkIgCAsIBPAjIAwAWIgDAFIg3AWQgzAUgmAFIgFADQgLAlAHAhQgLByAKBeQAZBCA8AfIA2BAIBhgSIArCNIAzCtIgzitIgriNIgOgsQAZgCAYgHIAcgKQBogtBDhHQBFg4BMglQAagOAegEQAlgGAeAYQAQANAQAVIALAPQA4BNgQBfQgMBUgrBKIgNAVIgWAlQgcAzgwAgIgTANQhEAthVAxQgxAZhGAZg");
	this.shape_105.setTransform(770.728,157.7906);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f().s("#000000").ss(1,1,1).p("AhcCSQgLgtABAAQAZAAAZgFIAcgIQBsgkBChDQBIgyBOgiQAbgMAfgCQAlgDAcAZQAPAPAPAVIAKAQQAzBRgVBdQgSBSgvBIIgOAVIgYAjQggAxgyAdIgUAMQhGAphcArQgyAWhMATIgZheQgxAAgvgJQgdgFglgJQgmgTgkgZQgVgOgWgRQgugggig4IgbgtIgHgOIgZg2QgghDgXhkQgDhMAkhnQAihfA8hBIAOgUIAuirIATgHQAVgIATgGIAUgFQAbgGAYAFQAlAIAfAWIhgBWIgJAqQAoAaAhAWIAsAeIgEAFIg6AMQg2AMgmgDIgFADQgRAjADAhQgbBvgFBfQAQBCA5AmQAVAiAZAkIBfgKIAeCPQASBWATBb");
	this.shape_106.setTransform(771.4107,154.6614);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#FFFFFF").s().p("AgZHSQgxAAgvgJQgdgFglgJQgmgTgkgZQgVgOgWgRQgugggig4IgbgtIgHgOIgZg2QgghDgXhkQgDhMAkhnQAihfA8hBIAOgUIAuirIATgHQAVgIATgGIAUgFQAbgGAYAFQAlAIAfAWIhgBWIgJAqIBJAwIAsAeIgEAFIg6AMQg2AMgmgDIgFADQgRAjADAhQgbBvgFBfQAQBCA5AmQAVAiAZAkIBfgKIAeCPIAlCxIglixIgeiPIgKgtQAZAAAZgFIAcgIQBsgkBChDQBIgyBOgiQAbgMAfgCQAlgDAcAZQAPAPAPAVIAKAQQAzBRgVBdQgSBSgvBIIgOAVIgYAjQggAxgyAdIgUAMQhGAphcArQgyAWhMATg");
	this.shape_107.setTransform(771.4107,154.6614);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_15},{t:this.shape_14}]},1).to({state:[{t:this.shape_17},{t:this.shape_16}]},1).to({state:[{t:this.shape_19},{t:this.shape_18}]},1).to({state:[{t:this.shape_21},{t:this.shape_20}]},1).to({state:[{t:this.shape_23},{t:this.shape_22}]},1).to({state:[{t:this.shape_25},{t:this.shape_24}]},1).to({state:[{t:this.shape_27},{t:this.shape_26}]},1).to({state:[{t:this.shape_29},{t:this.shape_28}]},1).to({state:[{t:this.shape_31},{t:this.shape_30}]},1).to({state:[{t:this.shape_33},{t:this.shape_32}]},1).to({state:[{t:this.shape_35},{t:this.shape_34}]},1).to({state:[{t:this.shape_37},{t:this.shape_36}]},1).to({state:[{t:this.shape_39},{t:this.shape_38}]},1).to({state:[{t:this.shape_41},{t:this.shape_40}]},1).to({state:[{t:this.shape_43},{t:this.shape_42}]},1).to({state:[{t:this.shape_45},{t:this.shape_44}]},1).to({state:[{t:this.shape_47},{t:this.shape_46}]},1).to({state:[{t:this.shape_49},{t:this.shape_48}]},1).to({state:[{t:this.shape_51},{t:this.shape_50}]},1).to({state:[{t:this.shape_53},{t:this.shape_52}]},1).to({state:[{t:this.shape_55},{t:this.shape_54}]},1).to({state:[{t:this.shape_57},{t:this.shape_56}]},1).to({state:[{t:this.shape_59},{t:this.shape_58}]},1).to({state:[{t:this.shape_61},{t:this.shape_60}]},1).to({state:[{t:this.shape_63},{t:this.shape_62}]},1).to({state:[{t:this.shape_65},{t:this.shape_64}]},1).to({state:[{t:this.shape_67},{t:this.shape_66}]},1).to({state:[{t:this.shape_69},{t:this.shape_68}]},1).to({state:[{t:this.shape_71},{t:this.shape_70}]},1).to({state:[{t:this.shape_73},{t:this.shape_72}]},1).to({state:[{t:this.shape_75},{t:this.shape_74}]},1).to({state:[{t:this.shape_77},{t:this.shape_76}]},1).to({state:[{t:this.shape_79},{t:this.shape_78}]},1).to({state:[{t:this.shape_81},{t:this.shape_80}]},1).to({state:[{t:this.shape_83},{t:this.shape_82}]},1).to({state:[{t:this.shape_85},{t:this.shape_84}]},1).to({state:[{t:this.shape_87},{t:this.shape_86}]},1).to({state:[{t:this.shape_89},{t:this.shape_88}]},1).to({state:[{t:this.shape_91},{t:this.shape_90}]},1).to({state:[{t:this.shape_93},{t:this.shape_92}]},1).to({state:[{t:this.shape_95},{t:this.shape_94}]},1).to({state:[{t:this.shape_97},{t:this.shape_96}]},1).to({state:[{t:this.shape_99},{t:this.shape_98}]},1).to({state:[{t:this.shape_101},{t:this.shape_100}]},1).to({state:[{t:this.shape_103},{t:this.shape_102}]},1).to({state:[{t:this.shape_105},{t:this.shape_104}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).to({state:[{t:this.shape_107},{t:this.shape_106}]},1).wait(1));

	// Каркас_рукава
	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByQgPgJgagPQgogVg2gaQg5gPgphFIgfgnQgcgigHgJQABgYBEhZQA+hXBTgyQAdgSAdgNQABAAAAAAg");
	this.shape_108.setTransform(728.8844,175.325);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg5gPgphFIgfgnQgcgigHgJQABgYBEhZQA+hXBTgyQAdgSAdgNIABAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByIgpgYg");
	this.shape_109.setTransform(728.8844,175.325);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByQgPgJgagPQgogVg2gaQg5gPgphFIgfgnQgcgigHgJQABgYBEhZQA+hXBTgyQAdgSAcgNg");
	this.shape_110.setTransform(728.8844,175.325);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg5gPgphFIgfgnQgcgigHgJQABgYBEhZQA+hXBTgyQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByIgpgYg");
	this.shape_111.setTransform(728.8844,175.325);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByQgPgJgagPQgogVg2gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hXBTgyQAdgSAcgNg");
	this.shape_112.setTransform(728.8844,175.325);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hXBTgyQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByIgpgYg");
	this.shape_113.setTransform(728.8844,175.325);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByIgpgYQgogVg2gaQg5gPgphFIgfgnQgcghgHgKQACgYBDhZQA+hXBTgyQAdgSAcgNg");
	this.shape_114.setTransform(728.8844,175.325);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg5gPgphFIgfgnQgcghgHgKQACgYBDhZQA+hXBTgyQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByg");
	this.shape_115.setTransform(728.8844,175.325);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByIgpgYQgogVg2gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hXBTgyQAdgSAcgNg");
	this.shape_116.setTransform(728.8844,175.325);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hXBTgyQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByg");
	this.shape_117.setTransform(728.8844,175.325);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByIgpgYQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hXBTgyQAdgSAcgNg");
	this.shape_118.setTransform(728.8844,175.325);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#FFFFFF").s().p("AAtDwQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hXBTgyQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iIByg");
	this.shape_119.setTransform(728.8844,175.325);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iHByIgqgYQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNg");
	this.shape_120.setTransform(728.8844,175.325);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#FFFFFF").s().p("AAtDwQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iHByg");
	this.shape_121.setTransform(728.8844,175.325);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iHByQgQgJgagPQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNg");
	this.shape_122.setTransform(728.8844,175.325);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#FFFFFF").s().p("AAtDwQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAfgDAdQAFAzgIBfQANB1iHByIgqgYg");
	this.shape_123.setTransform(728.8844,175.325);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAegDAeQAFAzgIBfQANB1iHByQgQgJgagPQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNg");
	this.shape_124.setTransform(728.8844,175.325);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#FFFFFF").s().p("AAtDwQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAegDAeQAFAzgIBfQANB1iHByIgqgYg");
	this.shape_125.setTransform(728.8844,175.325);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfApAiQAmAegDAeQAFAzgIBfQANB1iHByIgqgYQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNg");
	this.shape_126.setTransform(728.8844,175.325);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#FFFFFF").s().p("AAtDwQgngVg3gaQg5gPgphFIgfgnQgcghgHgKQABgYBEhZQA+hWBTgzQAdgSAcgNIACAAIAYgJIAEAFIASAUQAeAfApAiQAmAegDAeQAFAzgIBfQANB1iHByg");
	this.shape_127.setTransform(728.8844,175.325);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByIgpgYQgogVg2gaQg6gPgohEIgfgoQgcghgHgKQABgYBDhZQA/hWBTgzQAcgSAdgNg");
	this.shape_128.setTransform(728.9094,175.325);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg6gPgohEIgfgoQgcghgHgKQABgYBDhZQA/hWBTgzQAcgSAdgNIACAAIAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByg");
	this.shape_129.setTransform(728.9094,175.325);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByIgpgYQgogVg2gaQg6gPgohEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgSAdgNg");
	this.shape_130.setTransform(728.9094,175.325);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg6gPgohEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgSAdgNIACAAIAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByg");
	this.shape_131.setTransform(728.9094,175.325);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByIgpgYQgogVg2gaQg6gPgohEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgRAdgOg");
	this.shape_132.setTransform(728.9094,175.325);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg6gPgohEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgRAdgOIACAAIAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByg");
	this.shape_133.setTransform(728.9094,175.325);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByIgpgYQgogVg2gaQg5gPgphEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgRAdgOg");
	this.shape_134.setTransform(728.9094,175.325);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg5gPgphEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgRAdgOIACAAIAYgJIAEAFIASAUQAeAfAoAiQAnAegDAeQAEAzgHBfQANB1iIByg");
	this.shape_135.setTransform(728.9094,175.325);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAdAfApAiQAnAegDAeQAEAzgHBfQANB1iIByIgpgYQgogVg2gaQg5gPgphEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgRAdgOg");
	this.shape_136.setTransform(728.9196,175.325);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#FFFFFF").s().p("AAtDwQgogVg2gaQg5gPgphEIgfgoQgcghgHgKQABgYBDhYQA/hXBTgzQAcgRAdgOIACAAIAYgJIAEAFIASAUQAdAfApAiQAnAegDAeQAEAzgHBfQANB1iIByg");
	this.shape_137.setTransform(728.9196,175.325);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAdAfApAiQAnAegDAeQAEAzgHBfQANB1iHByIgqgYQgngVg3gaQg5gPgphEIgfgnQgcgigHgJQABgZBDhYQA/hXBTgzQAcgRAdgOg");
	this.shape_138.setTransform(728.9196,175.325);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#FFFFFF").s().p("AAtDwQgngVg3gaQg5gPgphEIgfgnQgcgigHgJQABgZBDhYQA/hXBTgzQAcgRAdgOIACAAIAYgJIAEAFIASAUQAdAfApAiQAnAegDAeQAEAzgHBfQANB1iHByg");
	this.shape_139.setTransform(728.9196,175.325);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f().s("#000000").ss(1,1,1).p("AA8j+IAYgJIAEAFIASAUQAdAfApAiQAnAegDAeQAEAygHBgQANB1iHByQgQgJgagPQgngVg3gZQg5gQgphEIgfgnQgcgigHgJQABgZBDhYQA/hXBTgzQAcgRAdgOg");
	this.shape_140.setTransform(728.9196,175.325);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#FFFFFF").s().p("AAtDwQgngVg3gZQg5gQgphEIgfgnQgcgigHgJQABgZBDhYQA/hXBTgzQAcgRAdgOIACAAIAYgJIAEAFIASAUQAdAfApAiQAnAegDAeQAEAygHBgQANB1iHByIgqgYg");
	this.shape_141.setTransform(728.9196,175.325);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f().s("#000000").ss(1,1,1).p("ABBj/IAYgIIAEAFIARAVQAeAfAnAiQAmAggDAdQADAzgJBgQAKB1iKBvQgQgJgZgPQgngXg2gbQg5gQgnhGIgegoQgcgigGgJQACgYBFhXQBAhWBUgxQAdgRAdgMg");
	this.shape_142.setTransform(728.6272,175.275);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#FFFFFF").s().p("AAnDwQgngXg2gbQg5gQgnhGIgegoQgcgigGgJQACgYBFhXQBAhWBUgxQAdgRAdgMIACgBIAYgIIAEAFIARAVQAeAfAnAiQAmAggDAdQADAzgJBgQAKB1iKBvIgpgYg");
	this.shape_143.setTransform(728.6272,175.275);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f().s("#000000").ss(1,1,1).p("ABFj/IAZgIIADAFIARAVQAdAhAnAiQAlAhgEAdQADAzgMBfQAIB2iNBsIgpgaQgmgWg2gdQg4gSglhHIgdgoQgbgjgGgJQACgXBHhXQBDhUBUgvQAdgQAdgMg");
	this.shape_144.setTransform(728.3723,175.225);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#FFFFFF").s().p("AAgDuQgmgWg2gdQg4gSglhHIgdgoIghgsQACgXBHhXQBDhUBUgvQAdgQAdgMIACAAIAZgIIADAFIARAVQAdAhAnAiQAlAhgEAdQADAzgMBfQAIB2iNBsg");
	this.shape_145.setTransform(728.3723,175.225);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f().s("#000000").ss(1,1,1).p("ABKkAIAYgHIAEAFIARAWQAcAhAmAjQAlAhgFAeQABAygOBgQAGB2iRBpQgPgKgYgQQglgYg2geQg4gUgjhHIgdgpQgZgkgGgJQADgYBJhTQBEhTBVguQAegPAdgLg");
	this.shape_146.setTransform(728.1298,175.15);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#FFFFFF").s().p("AAaDtQglgYg2geQg4gTgjhHIgdgqIgfgtQADgWBJhVQBEhSBVguQAegPAdgLIACgBIAYgHIAEAFIARAWQAcAhAmAjQAlAhgFAeQABAygOBfQAGB3iRBpIgngbg");
	this.shape_147.setTransform(728.1298,175.15);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f().s("#000000").ss(1,1,1).p("ABOkAIAZgHIADAGIAQAWQAbAhAmAlQAkAigFAdQAAAzgQBeQADB2iUBnQgOgLgZgRQgkgZg1gfQg3gUgihJIgbgqQgZgkgFgJQADgXBLhTQBGhRBWgrQAdgPAegKg");
	this.shape_148.setTransform(727.9309,175.075);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#FFFFFF").s().p("AASDsQgkgZg1gfQg3gUgihJIgbgqIgegtQADgXBLhTQBGhRBWgrQAdgPAegKIACgBIAZgHIADAGIAQAWQAbAhAmAlQAkAigFAdQAAAzgQBeQADB2iUBnIgngcg");
	this.shape_149.setTransform(727.9309,175.075);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f().s("#000000").ss(1,1,1).p("ABSj/IAZgHIADAGIAQAWQAbAiAkAlQAjAjgFAdQgCAzgRBeQABB2iXBjQgPgLgYgRQgjgag0ghQg3gVgghKIgagqQgYglgGgIQAEgYBNhRQBIhOBWgqQAegPAegJQACgBAAABg");
	this.shape_150.setTransform(727.7066,174.975);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#FFFFFF").s().p("AALDrQgjgag0ghQg3gVgghKIgagqIgegtQAEgYBNhRQBIhOBWgqQAegPAegJIACAAIAZgHIADAGIAQAWQAbAiAkAlQAjAjgFAdQgCAzgRBeQABB2iXBjIgngcg");
	this.shape_151.setTransform(727.7066,174.975);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f().s("#000000").ss(1,1,1).p("ABWkAIAZgGIADAGIAQAWQAZAjAkAmQAjAjgHAdQgCAzgTBeQgCB2iaBhQgOgMgYgSQgjgbgzghQg2gXgehKIgagsQgXgkgFgJQAFgYBOhOQBKhPBXgnQAfgNAdgJg");
	this.shape_152.setTransform(727.5015,174.9);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#FFFFFF").s().p("AAEDpQgjgbgzgiQg2gXgehKIgagrIgcguQAFgWBOhQQBKhOBXgnQAfgNAdgJIACgBIAZgFIADAFIAQAXQAZAiAkAmQAjAjgHAdQgCA0gTBdQgCB2iaBgIgmgdg");
	this.shape_153.setTransform(727.5015,174.9);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f().s("#000000").ss(1,1,1).p("ABbj/IAZgGIADAGIAOAXQAaAjAjAnQAhAkgHAdQgDAzgWBdQgEB2idBdIgkgfQgjgbgygjQg2gYgchLIgZgsQgWglgFgJQAFgXBRhNQBMhMBXglQAegOAfgIg");
	this.shape_154.setTransform(727.3035,174.775);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#FFFFFF").s().p("AgCDnQgjgbgygjQg2gYgchLIgZgsIgbguQAFgXBRhNQBMhMBXglQAegOAfgIIACAAIAZgGIADAGIAOAXQAaAjAjAnQAhAkgHAdQgDAzgWBdQgEB2idBdg");
	this.shape_155.setTransform(727.3035,174.775);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f().s("#000000").ss(1,1,1).p("ABfj/IAZgFIADAGIAOAXQAYAkAjAnQAgAlgHAdQgFAygXBdQgHB2ifBaQgOgMgVgTQgjgdgygkQg1gagahLIgXgtQgWglgEgJQAFgXBShLQBOhKBXgjQAfgNAfgIg");
	this.shape_156.setTransform(727.1203,174.675);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#FFFFFF").s().p("AgIDmQgjgdgygkQg1gagahLIgXgtIgaguQAFgXBShLQBOhKBXgjQAfgNAfgIIACAAIAZgFIADAGIAOAXQAYAkAjAnQAgAlgHAdQgFAygXBdQgHB2ifBaIgjgfg");
	this.shape_157.setTransform(727.1203,174.675);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f().s("#000000").ss(1,1,1).p("ABjj/IAZgEIADAGIAOAXQAXAkAiApQAfAlgHAdQgGAygZBdQgKB1iiBXIgighQgjgdgwglQg0gbgZhMIgWgtQgUgmgFgJQAGgXBUhJQBPhIBYghQAfgMAfgHg");
	this.shape_158.setTransform(726.9471,174.575);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#FFFFFF").s().p("AgPDjQgjgdgwglQg0gbgZhMIgWgtIgZgvQAGgXBUhJQBPhIBYghQAfgMAfgHIACgBIAZgEIADAGIAOAXQAXAkAiApQAfAlgHAdQgGAygZBdQgKB1iiBXg");
	this.shape_159.setTransform(726.9471,174.575);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f().s("#000000").ss(1,1,1).p("ABnj+IAZgEIADAGIANAYQAXAkAgAqQAfAlgIAdQgHAzgbBbQgMB2ilBTQgMgNgWgUQghgegvgnQg1gcgWhNIgVgtIgXgwQAGgWBVhHQBRhHBYgfQAggLAfgGg");
	this.shape_160.setTransform(726.7915,174.425);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#FFFFFF").s().p("AgXDiQghgegvgnQg1gcgWhNIgVgtIgXgwQAGgWBVhHQBRhHBYgfQAggLAfgGIACgBIAZgEIADAGIANAYQAXAkAgAqQAfAlgIAdQgHAzgbBbQgMB2ilBTIgighg");
	this.shape_161.setTransform(726.7915,174.425);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f().s("#000000").ss(1,1,1).p("ABqj9IAagEIACAGIANAYQAWAmAgAqQAeAmgJAdQgIAxgdBcQgPB1inBQIghgiQgggfgvgoQgzgegVhNIgUguIgWgvQAHgWBXhGQBShEBZgeQAfgKAfgGg");
	this.shape_162.setTransform(726.6038,174.3);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#FFFFFF").s().p("AgeDfQgggegvgoQgzgegVhNIgUguIgWgvQAHgXBXhEQBShFBZgdQAfgLAfgGIACAAIAagDIACAFIANAYQAWAmAgAqQAeAmgJAcQgIAygdBcQgPB1inBQg");
	this.shape_163.setTransform(726.6038,174.3);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f().s("#000000").ss(1,1,1).p("ABuj8IAagDIACAGIAMAZQAVAlAfAqQAeAogKAbQgJAzgfBbQgRB0ipBMQgMgNgVgWQgggfgtgpQgygfgUhNIgSgvQgRgogEgIQAHgVBYhEQBUhDBZgbQAggKAfgFg");
	this.shape_164.setTransform(726.4766,174.15);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#FFFFFF").s().p("AglDdQgggggtgpQgygegUhOIgSgtIgVgxQAHgWBYhDQBUhCBZgcQAggKAfgFIACAAIAagDIACAGIAMAZQAVAlAfAqQAeAngKAdQgJAygfBbQgRB0ipBMIghgjg");
	this.shape_165.setTransform(726.4766,174.15);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f().s("#000000").ss(1,1,1).p("AByj7IAZgDIADAGIALAZQAVAnAeArQAcAogKAbQgKAyghBaQgUB0irBJQgMgOgUgWQgfgggtgqQgxgggRhOIgSgvQgQgpgEgIQAIgVBahBQBVhBBagaQAfgJAggEg");
	this.shape_166.setTransform(726.3163,174);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#FFFFFF").s().p("AgsDaQgfgfgtgrQgxgfgRhOIgSguIgUgyQAIgVBahBQBVhBBagaQAfgIAggFIACAAIAZgCIADAFIALAZQAVAmAeArQAcAogKAcQgKAyghBaQgUB0irBIIgggkg");
	this.shape_167.setTransform(726.3163,174);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f().s("#000000").ss(1,1,1).p("AB2j6IAZgCIACAHIALAYQAVAnAcArQAbApgKAcQgLAxgjBZQgWB0iuBFQgLgOgUgXQgeghgsgrQgwghgQhOIgQgvQgPgpgEgIQAJgVBbg/QBXg/BZgXQAggJAggEg");
	this.shape_168.setTransform(726.172,173.825);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FFFFFF").s().p("AgzDYQgeghgsgrQgwghgQhOIgQgvIgTgxQAJgVBbg/QBXg/BZgXQAggJAggEIACAAIAZgCIACAHIALAYQAVAnAcArQAbApgKAcQgLAxgjBZQgWB0iuBFIgfglg");
	this.shape_169.setTransform(726.172,173.825);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f().s("#000000").ss(1,1,1).p("AB5j5IAagBIACAGIALAZQATAnAbAsQAbAqgLAbQgMAxglBZQgZBzivBBQgMgPgTgWQgdgjgrgrQgvgjgOhPIgPguQgOgqgEgIQAJgVBdg9QBYg8BagWQAggIAfgDg");
	this.shape_170.setTransform(726.0468,173.675);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#FFFFFF").s().p("Ag6DWQgdgjgrgrQgvgjgOhPIgPguIgSgyQAJgVBdg9QBYg8BagWQAggIAfgDIACAAIAagBIACAGIALAZQATAnAbAsQAbAqgLAbQgMAxglBZQgZBzivBBIgfglg");
	this.shape_171.setTransform(726.0468,173.675);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f().s("#000000").ss(1,1,1).p("AB8j3IAagBIACAHIAKAZQASAnAbAtQAaApgMAbQgOAygmBXQgbBziyA9QgLgPgSgXQgdgjgpgtQgvgjgMhPIgOgvQgNgqgDgIQAJgVBeg6QBag7BZgUQAhgGAfgDg");
	this.shape_172.setTransform(725.9503,173.475);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#FFFFFF").s().p("AhBDTQgdgjgpgtQgvgjgMhPIgOgvIgQgyQAJgVBeg6QBag7BZgUQAhgGAfgDIACAAIAagBIACAHIAKAZQASAnAbAtQAaApgMAbQgOAygmBXQgbBziyA9Igdgmg");
	this.shape_173.setTransform(725.9503,173.475);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f().s("#000000").ss(1,1,1).p("ACAj1IAaAAIABAGIAKAZQARAoAaAtQAZAqgNAbQgNAxgqBXQgdByizA5QgLgPgSgYQgbgjgpguQguglgKhPIgMgwQgNgqgDgIQAKgUBfg4QBbg4BagSQAggHAggCQABAAABABg");
	this.shape_174.setTransform(725.8224,173.275);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#FFFFFF").s().p("AhIDQQgbgjgpguQguglgKhPIgMgwIgQgyQAKgUBfg4QBbg4BagSQAggHAggCIACABIAaAAIABAGIAKAZQARAoAaAtQAZAqgNAbQgNAxgqBXQgdByizA5Igdgng");
	this.shape_175.setTransform(725.8224,173.275);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f().s("#000000").ss(1,1,1).p("ACDj0IAaABIABAGIAJAaQARAoAZAuQAYAqgNAbQgPAxgrBVQggByi1A1IgcgoQgbgkgngvQgtglgIhQIgLgwQgLgqgEgIQAKgUBhg2QBcg2BagQQAhgGAfgBg");
	this.shape_176.setTransform(725.7034,173.075);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#FFFFFF").s().p("AhPDNQgbgkgngvQgtglgIhQIgLgwQgLgqgEgIQAKgUBhg2QBcg2BagQQAhgGAfgBIACAAIAaABIABAGIAJAaQARAoAZAuQAYAqgNAbQgPAxgrBVQggByi1A1g");
	this.shape_177.setTransform(725.7034,173.075);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f().s("#000000").ss(1,1,1).p("ACHjxIAZABIACAGIAIAaQAPAoAZAvQAXArgOAaQgQAxgtBUQgiBxi3AxIgbgoQgaglgmgwQgsgngGhPIgKgwQgKgrgDgIQAKgTBig0QBdg0BagOQAhgFAfgBQACAAABABg");
	this.shape_178.setTransform(725.6363,172.825);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#FFFFFF").s().p("AhWDLQgaglgmgwQgsgngGhPIgKgwQgKgrgDgIQAKgTBig0QBdg0BagOQAhgFAfgBIADABIAZABIACAGIAIAaQAPAoAZAvQAXArgOAaQgQAxgtBUQgiBxi3Axg");
	this.shape_179.setTransform(725.6363,172.825);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f().s("#000000").ss(1,1,1).p("ACJjvIAaABIABAHIAIAaQAPAoAXAvQAWAsgOAaQgRAwgvBUQgkBwi6AtQgJgQgQgZQgZglglgxQgrgogEhPIgJgxQgJgrgDgIQALgSBjgyQBegyBagMQAhgFAfABg");
	this.shape_180.setTransform(725.5591,172.5975);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#FFFFFF").s().p("AhdDIQgZglglgxQgrgogEhPIgJgxIgMgzQALgSBjgyQBegyBagMQAhgFAfABIACAAIAaABIABAHIAIAaQAPAoAXAvQAWAsgOAaQgRAwgvBUQgkBwi6AtIgZgpg");
	this.shape_181.setTransform(725.5591,172.5975);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f().s("#000000").ss(1,1,1).p("ACNjtIAZACIABAHIAIAaQANApAXAvQAVAtgPAZQgSAvgwBUQgnBvi7AoQgJgPgQgaQgYgmgkgxQgqgpgChPIgIgyQgIgrgCgHQALgTBkgvQBggwBZgKQAhgEAgABg");
	this.shape_182.setTransform(725.4711,172.3389);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#FFFFFF").s().p("AhkDFQgYgmgkgxQgqgpgChPIgIgyQgIgrgCgHQALgTBkgvQBggwBZgKQAhgEAgABIACAAIAZACIABAHIAIAaQANApAXAvQAVAtgPAZQgSAvgwBUQgnBvi7AoIgZgpg");
	this.shape_183.setTransform(725.4711,172.3389);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f().s("#000000").ss(1,1,1).p("ACPjqIAaACIABAHIAHAaQANApAVAwQAUAtgPAZQgUAugxBTQgqBvi8AkIgYgqQgXgngigyQgqgqAAhPIgGgyQgHgrgDgHQAMgSBlgtQBhguBZgIQAhgDAfABg");
	this.shape_184.setTransform(725.4087,172.05);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#FFFFFF").s().p("AhrDDQgXgngigzQgqgqAAhPIgGgxQgHgsgDgHQAMgSBlgtQBhguBZgIQAhgDAfABIACABIAaACIABAHIAHAaQANApAVAwQAUAtgPAaQgUAtgxBTQgqBvi8Akg");
	this.shape_185.setTransform(725.4087,172.05);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f().s("#000000").ss(1,1,1).p("ACTjnIAZADIABAGIAGAbQAMApAUAxQAUAsgQAaQgUAtg0BSQgsBui+AgIgWgrQgXgnghgzQgogrAChPIgFgyQgGgrgDgIQAMgRBmgrQBigrBZgHQAhgCAgACg");
	this.shape_186.setTransform(725.3356,171.775);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#FFFFFF").s().p("AhxC/QgXgnghgzQgogrAChPIgFgyQgGgrgDgIQAMgRBmgrQBigrBZgHQAhgCAgACIACABIAZADIABAGIAGAbQAMApAUAxQAUAsgQAaQgUAtg0BSQgsBui+Agg");
	this.shape_187.setTransform(725.3356,171.775);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f().s("#000000").ss(1,1,1).p("ACVjkIAZADIABAHIAGAaQALAqATAxQASAugQAYQgVAtg2BRQguBti/AbQgIgQgOgbQgVgnggg0QgngsAEhPIgEgyQgFgsgCgHQAMgRBngoQBjgpBYgFQAhgCAgADQACABAAAAg");
	this.shape_188.setTransform(725.3015,171.46);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#FFFFFF").s().p("Ah5C8QgVgnggg0QgngsAEhPIgEgyQgFgsgCgHQAMgRBngoQBjgpBYgFQAhgCAgADIACABIAZADIABAHIAGAaQALAqATAxQASAugQAYQgVAtg2BRQguBti/AbIgWgrg");
	this.shape_189.setTransform(725.3015,171.46);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_109},{t:this.shape_108}]}).to({state:[{t:this.shape_111},{t:this.shape_110}]},1).to({state:[{t:this.shape_113},{t:this.shape_112}]},1).to({state:[{t:this.shape_113},{t:this.shape_112}]},1).to({state:[{t:this.shape_115},{t:this.shape_114}]},1).to({state:[{t:this.shape_117},{t:this.shape_116}]},1).to({state:[{t:this.shape_117},{t:this.shape_116}]},1).to({state:[{t:this.shape_117},{t:this.shape_116}]},1).to({state:[{t:this.shape_119},{t:this.shape_118}]},1).to({state:[{t:this.shape_119},{t:this.shape_118}]},1).to({state:[{t:this.shape_121},{t:this.shape_120}]},1).to({state:[{t:this.shape_123},{t:this.shape_122}]},1).to({state:[{t:this.shape_125},{t:this.shape_124}]},1).to({state:[{t:this.shape_125},{t:this.shape_124}]},1).to({state:[{t:this.shape_125},{t:this.shape_124}]},1).to({state:[{t:this.shape_127},{t:this.shape_126}]},1).to({state:[{t:this.shape_129},{t:this.shape_128}]},1).to({state:[{t:this.shape_129},{t:this.shape_128}]},1).to({state:[{t:this.shape_131},{t:this.shape_130}]},1).to({state:[{t:this.shape_131},{t:this.shape_130}]},1).to({state:[{t:this.shape_133},{t:this.shape_132}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_135},{t:this.shape_134}]},1).to({state:[{t:this.shape_137},{t:this.shape_136}]},1).to({state:[{t:this.shape_139},{t:this.shape_138}]},1).to({state:[{t:this.shape_139},{t:this.shape_138}]},1).to({state:[{t:this.shape_141},{t:this.shape_140}]},1).to({state:[{t:this.shape_141},{t:this.shape_140}]},1).to({state:[{t:this.shape_141},{t:this.shape_140}]},1).to({state:[{t:this.shape_143},{t:this.shape_142}]},1).to({state:[{t:this.shape_145},{t:this.shape_144}]},1).to({state:[{t:this.shape_147},{t:this.shape_146}]},1).to({state:[{t:this.shape_149},{t:this.shape_148}]},1).to({state:[{t:this.shape_151},{t:this.shape_150}]},1).to({state:[{t:this.shape_153},{t:this.shape_152}]},1).to({state:[{t:this.shape_155},{t:this.shape_154}]},1).to({state:[{t:this.shape_157},{t:this.shape_156}]},1).to({state:[{t:this.shape_159},{t:this.shape_158}]},1).to({state:[{t:this.shape_161},{t:this.shape_160}]},1).to({state:[{t:this.shape_163},{t:this.shape_162}]},1).to({state:[{t:this.shape_165},{t:this.shape_164}]},1).to({state:[{t:this.shape_167},{t:this.shape_166}]},1).to({state:[{t:this.shape_169},{t:this.shape_168}]},1).to({state:[{t:this.shape_171},{t:this.shape_170}]},1).to({state:[{t:this.shape_173},{t:this.shape_172}]},1).to({state:[{t:this.shape_175},{t:this.shape_174}]},1).to({state:[{t:this.shape_177},{t:this.shape_176}]},1).to({state:[{t:this.shape_179},{t:this.shape_178}]},1).to({state:[{t:this.shape_181},{t:this.shape_180}]},1).to({state:[{t:this.shape_183},{t:this.shape_182}]},1).to({state:[{t:this.shape_185},{t:this.shape_184}]},1).to({state:[{t:this.shape_187},{t:this.shape_186}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).to({state:[{t:this.shape_189},{t:this.shape_188}]},1).wait(1));

	// рукав_правый
	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f().s("#000000").ss(1,1,1).p("ABckEQj5BPgtDqQgDAOAPAPQB1B6CfA5QCXiagrjdQgLg6gwgqQgXgVgUgZg");
	this.shape_190.setTransform(-340.6261,95.575);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#FFFFFF").s().p("Ai+BSQgPgPADgOQAtjqD5hPQAUAZAXAVQAwAqALA6QArDdiXCaQifg5h1h6g");
	this.shape_191.setTransform(-340.6261,95.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_191},{t:this.shape_190}]},67).wait(13));

	// Каркас_правой_руки
	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f().s("#000000").ss(1,1,1).p("Aj8H0QgHgDgEgJQgLgbgLgGQgdgOApgfIAsg9Ig8gJIA/gwIAtAAIAhAAQAPgaAVgnQAohOAwhqQAQgqAFgaQAFhIAvkmQAqg1AsggQAlgcAeAEQA6AUAZA+QAGAQADARQANBLgnA+QgKArguBNQgDAlgOAwQgPBFgkBOIgCAFQgBABAAABQgrBWhUBmQhJBbgfAfQgDACgBACQhlA6gnAQIgKACg");
	this.shape_192.setTransform(706.6075,219.4552);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#FFFFFF").s().p("Aj8H0QgHgDgEgJQgLgbgLgGQgdgOApgfIAsg9Ig8gJIA/gwIAtAAIAhAAIAkhBQAohOAwhqQAQgqAFgaQAFhIAvkmQAqg1AsggQAlgcAeAEQA6AUAZA+QAGAQADARQANBLgnA+QgKArguBNQgDAlgOAwQgPBFgkBOIgCAFIgBACQgrBWhUBmQhJBbgfAfIgEAEQhlA6gnAQIgKACg");
	this.shape_193.setTransform(706.6075,219.4552);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f().s("#000000").ss(1,1,1).p("Aj2H4QgHgDgEgJQgLgagMgGQgdgNAnggIArg/Ig9gGIA+gyIAtgCIAigBQAOgbAUgnQAnhPAvhrQAQgpAFgcQAGhIAskmQAqg1AsggQAlgcAeADQA6AUAaA/QAGAPADARQANBMgnA+QgKArgtBMQgDAlgOAwQgPBFgjBPQgCACAAACQgBABAAABQgqBYhTBlQhGBdgfAgQgCACgBABQhjA+gmAQIgKADg");
	this.shape_194.setTransform(707.1207,219.8352);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#FFFFFF").s().p("Aj2H4QgHgDgEgJQgLgagMgGQgdgNAnggIArg/Ig9gGIA+gyIAtgCIAigBIAihCQAnhPAvhrQAQgpAFgcQAGhIAskmQAqg1AsggQAlgcAeADQA6AUAaA/QAGAPADARQANBMgnA+QgKArgtBMQgDAlgOAwQgPBFgjBPIgCAEIgBACQgqBYhTBlQhGBdgfAgIgDADQhjA+gmAQIgKADg");
	this.shape_195.setTransform(707.1207,219.8352);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f().s("#000000").ss(1,1,1).p("AjvH8QgIgDgEgIQgMgbgMgFQgdgMAmghIAphAIg9gFIA9g0QAYgCAVgBIAigCQANgcAUgnQAmhQAthsQAQgpAFgcQAGhIAqknQAqg1AsghQAlgbAeADQA6ATAaA/QAGAQADAQQAOBLgnA/QgJArgtBNQgEAlgNAwQgPBFgjBOQgBACAAACQgBACAAAAQgpBYhRBnQhEBegeAgIgDAEQhiBAglASIgKADg");
	this.shape_196.setTransform(707.6354,220.1852);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#FFFFFF").s().p("AjvH8QgIgDgEgIQgMgbgMgFQgdgMAmghIAphAIg9gFIA9g0IAtgDIAigCIAhhDQAmhQAthsQAQgpAFgcQAGhIAqknQAqg1AsghQAlgbAeADQA6ATAaA/QAGAQADAQQAOBLgnA/QgJArgtBNQgEAlgNAwQgPBFgjBOIgBAEIgBACQgpBYhRBnQhEBegeAgIgDAEQhiBAglASIgKADg");
	this.shape_197.setTransform(707.6354,220.1852);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f().s("#000000").ss(1,1,1).p("AjpIAQgHgCgFgJQgMgagMgFQgegMAlgiIAnhBIg9gDIA7g2QAYgDAVgBQASgBARgCQANgdATgoQAkhPAthuQAQgpAEgdQAGhIApknQAqg1ArghQAkgbAfACQA6AUAaA+QAGAPAEARQANBLgmA/QgJArgtBNQgDAlgNAwQgOBGgjBOQgBABgBADIAAACQgpBYhOBnQhDBfgcAhQgCADgBABQhgBDgkATIgKADg");
	this.shape_198.setTransform(708.1002,220.5396);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#FFFFFF").s().p("AjoIAQgIgCgFgJQgMgagMgFQgegMAlgiIAnhBIg9gDIA8g2IAtgEIAigDIAghFQAkhPAthuQAQgpAEgdQAGhIApknQAqg1ArghQAkgbAfACQA7AUAZA+QAGAPAEARQANBLgmA/QgJArgtBNQgDAlgNAwQgOBGgjBOIgBAEIgBACQgpBYhOBnQhDBfgcAhIgDAEQhgBDgkATIgKADg");
	this.shape_199.setTransform(708.1002,220.5396);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f().s("#000000").ss(1,1,1).p("AjgIDQgIgCgFgIQgNgagMgEQgegLAkgjIAlhDIg9gBIA5g3QAZgEAVgCIAigEQANgeASgoQAjhRArhuQAQgqAFgcQAFhIAokoQApg1AsghQAkgcAfADQA6ATAaA+QAGAQADAQQAPBMgnA+QgJArgrBOQgEAlgMAwQgOBFgiBOIgCAEIgBACQgnBZhMBoQhCBggbAhIgDAEQhdBGgkAUQgFADgFAAg");
	this.shape_200.setTransform(708.4733,220.8852);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#FFFFFF").s().p("AjgIDQgIgCgFgIQgNgagMgEQgegLAkgjIAlhDIg9gBIA5g3QAZgEAVgCIAigEIAfhGQAjhRArhuQAQgqAFgcQAFhIAokoQApg1AsghQAkgcAfADQA6ATAaA+QAGAQADAQQAPBMgnA+QgJArgrBOQgEAlgMAwQgOBFgiBOIgCAEIgBACQgnBZhMBoQhCBggbAhIgDAEQhdBGgkAUQgFADgFAAg");
	this.shape_201.setTransform(708.4733,220.8852);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f().s("#000000").ss(1,1,1).p("AjYIHQgIgCgFgJQgOgZgMgEQgfgKAjgkIAkhDIg+AAIA4g5QAZgFAVgDQARgCARgDQAMgeASgoQAhhRArhwQAPgqAFgdQAFhIAmkoQApg1AsghQAkgcAfADQA6ATAaA+QAGAPAEARQAOBLgmA+QgJAsgrBNQgDAlgMAxQgOBFgiBNQgBACAAADIgBABQgmBahLBoQg/BhgaAiIgDAEQhbBJgjAUIgKAEg");
	this.shape_202.setTransform(708.8752,221.2396);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#FFFFFF").s().p("AjlH8QgOgZgMgEQgfgKAjgkIAkhDIg+AAIA4g5QAZgFAVgDIAigFIAehGQAhhRArhwQAPgqAFgdQAFhIAmkoQApg1AsghQAkgcAfADQA6ATAaA+QAGAPAEARQAOBLgmA+QgJAsgrBNQgDAlgMAxQgOBFgiBNIgBAFIgBABQgmBahLBoQg/BhgaAiIgDAEQhbBJgjAUIgKAEIgIABQgIgCgFgJg");
	this.shape_203.setTransform(708.8752,221.2396);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f().s("#000000").ss(1,1,1).p("AjQIKQgIgCgFgIQgPgagMgDQgfgJAiglIAhhEIg9ACIA2g7QAZgGAVgDQARgDASgDQALgfAQgpQAhhRAphxQAPgqAFgdQAEhJAlkoQAqg1ArghQAkgdAeADQA8ATAaA+QAGAQADAQQAPBMgmA+QgJArgqBNQgCAlgNAxQgOBFghBOQgBABAAADQgBABAAABQgmBZhIBqIhWCEIgDAEQhYBLgkAWIgJAEg");
	this.shape_204.setTransform(709.2772,221.5607);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#FFFFFF").s().p("AjdIAQgPgagMgDQgfgJAiglIAhhEIg9ACIA2g7QAZgGAVgDIAjgGIAbhIQAhhRAphxQAPgqAFgdQAEhJAlkoQAqg1ArghQAkgdAeADQA8ATAaA+QAGAQADAQQAPBMgmA+QgJArgqBNQgCAlgNAxQgOBFghBOIgBAEIgBACQgmBZhIBqIhWCEIgDAEQhYBLgkAWIgJAEIgIABQgIgCgFgIg");
	this.shape_205.setTransform(709.2772,221.5607);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f().s("#000000").ss(1,1,1).p("AjJINQgHgCgGgIQgPgYgNgDQgfgIAhgnIAghFIg+AEIA1g8QAZgHAUgEQARgDASgEQALgfAQgpQAfhTAohyQAOgqAGgeQAEhIAjkoQApg1AsgiQAjgdAfADQA7ATAaA+QAGAPAEARQAPBLglA+QgJArgqBOQgDAlgMAxQgMBFghBNIgCAFIgBACQgkBZhGBqIhTCGIgDAFQhWBNgjAXIgJAEg");
	this.shape_206.setTransform(709.7041,221.8607);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#FFFFFF").s().p("AjWIDQgPgYgNgDQgfgIAhgnIAghFIg+AEIA1g8QAZgHAUgEIAjgHQALgfAQgpQAfhTAohyQAOgqAGgeQAEhIAjkoQApg1AsgiQAjgdAfADQA7ATAaA+QAGAPAEARQAPBLglA+QgJArgqBOQgDAlgMAxQgMBFghBNIgCAFIgBACQgkBZhGBqIhTCGIgDAFQhWBNgjAXIgJAEIgJABQgHgCgGgIg");
	this.shape_207.setTransform(709.7041,221.8607);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f().s("#000000").ss(1,1,1).p("AjAIQQgIgCgGgHQgQgYgMgDQgggHAggnIAdhHIg9AGIAzg9QAZgJAUgEQASgEASgEQAKggAPgpQAdhTAnhzQAPgrAFgeQAEhIAikoQAog2AsgiQAjgcAfACQA7ASAbA/IAKAfQAOBLglA/QgIArgpBOQgCAlgNAxQgMBGghBMQgBACAAACIgBACQgkBahDBrIhQCIQgCACgBACQhUBPgiAYIgJAFg");
	this.shape_208.setTransform(710.1291,222.1649);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#FFFFFF").s().p("AjOIHQgQgYgMgDQgggHAggnIAdhHIg9AGIAzg9QAZgJAUgEIAkgIIAZhJIBEjGQAPgrAFgeQAEhIAikoQAog2AsgiQAjgcAfACQA7ASAbA/IAKAfQAOBLglA/QgIArgpBOQgCAlgNAxQgMBGghBMIgBAEIgBACQgkBahDBrIhQCIIgDAEQhUBPgiAYIgJAFIgIABQgIgCgGgHg");
	this.shape_209.setTransform(710.1291,222.1649);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f().s("#000000").ss(1,1,1).p("Ai4ITQgHgCgGgHQgSgXgMgDQgfgGAegoIAbhHIg9AHIAxg/QAZgJAVgFQARgEASgFQAJghAPgpIBCjIQANgqAGgfQADhIAhkpQApg1ArgiQAjgdAfACQA7ASAbA+QAGAPAEARQAPBLglA/QgIArgpBOQgCAlgMAxQgMBGggBMQgBACAAACQgBACAAAAQgjBahCBsIhMCJQgCACgBACQhRBSghAZIgJAFg");
	this.shape_210.setTransform(710.5434,222.4651);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#FFFFFF").s().p("AjFIKQgSgXgMgDQgfgGAegoIAbhHIg9AHIAxg/QAZgJAVgFIAjgJQAJghAPgpIBCjIQANgqAGgfQADhIAhkpQApg1ArgiQAjgdAfACQA7ASAbA+QAGAPAEARQAPBLglA/QgIArgpBOQgCAlgMAxQgMBGggBMIgBAEIgBACQgjBahCBsIhMCJIgDAEQhRBSghAZIgJAFIgJABQgHgCgGgHg");
	this.shape_211.setTransform(710.5434,222.4651);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f().s("#000000").ss(1,1,1).p("AiwIWQgIgBgGgIQgSgWgMgDQgggFAdgpIAahIIg9AKIAvhBQAZgLAUgFQARgEATgGQAIghAOgqIA/jJQANgrAHgeQAChIAfkqQApg1ArgjQAjgcAfACQA7ASAbA+IAKAfQAQBLglA/QgIArgoBOQgCAmgMAxQgLBGggBLIgCAFQAAABAAAAQgjBbg/BsIhJCKIgDAEQhPBUggAaIgJAGg");
	this.shape_212.setTransform(711.0165,222.7434);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#FFFFFF").s().p("Ai+INQgSgWgMgDQgggFAdgpIAahIIg9AKIAvhBQAZgLAUgFIAkgKQAIghAOgqIA/jJQANgrAHgeQAChIAfkqQApg1ArgjQAjgcAfACQA7ASAbA+IAKAfQAQBLglA/QgIArgoBOQgCAmgMAxQgLBGggBLIgCAFIAAABQgjBbg/BsIhJCKIgDAEQhPBUggAaIgJAGIgIABQgIgBgGgIg");
	this.shape_213.setTransform(711.0165,222.7434);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f().s("#000000").ss(1,1,1).p("AioIYQgIAAgGgIQgTgWgMgCQgggEAcgqIAXhJIg8AMIAthCQAZgMAUgGQARgFATgGQAHgiANgqIA9jLQANgqAGgfQADhJAdkpQApg2AqgiQAkgdAeACQA8ASAbA9QAHAPADARQAQBLgkA/QgIArgoBOQgBAlgMAyQgLBGggBLQgBACAAACIgBACQghBbg9BsIhHCMIgCAEQhMBWggAbIgIAGg");
	this.shape_214.setTransform(711.4938,223.0401);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#FFFFFF").s().p("Ai2IQQgTgWgMgCQgggEAcgqIAXhJIg8AMIAthCQAZgMAUgGIAkgLQAHgiANgqIA9jLQANgqAGgfQADhJAdkpQApg2AqgiQAkgdAeACQA8ASAbA9QAHAPADARQAQBLgkA/QgIArgoBOQgBAlgMAyQgLBGggBLIgBAEIgBACQghBbg9BsIhHCMIgCAEQhMBWggAbIgIAGIgJABQgIAAgGgIg");
	this.shape_215.setTransform(711.4938,223.0401);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f().s("#000000").ss(1,1,1).p("AifIbQgIgBgHgHQgTgVgNgCQgggDAbgrIAVhJIg8ANIAshDQAYgNAUgHQARgFATgHQAHgiAMgqIA6jNQAMgrAHgfQAChIAckqQAog2ArgiQAjgdAfACQA7ARAcA+QAGAPAEAQQAQBLgkA/QgIArgnBPQgBAlgLAxQgLBHgfBKQgBACgBACIAAACQghBcg7BsQgzBogQAlIgCAEQhKBYgfAcIgIAGg");
	this.shape_216.setTransform(711.9438,223.2935);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#FFFFFF").s().p("AiuITQgTgVgNgCQgggDAbgrIAVhJIg8ANIAshDQAYgNAUgHQARgFATgHQAHgiAMgqIA6jNQAMgrAHgfQAChIAckqQAog2ArgiQAjgdAfACQA7ARAcA+QAGAPAEAQQAQBLgkA/QgIArgnBPQgBAlgLAxQgLBHgfBKIgCAEIAAACQghBcg7BsQgzBogQAlIgCAEQhKBYgfAcIgIAGIgIACQgIgBgHgHg");
	this.shape_217.setTransform(711.9438,223.2935);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f().s("#000000").ss(1,1,1).p("AiXIdQgIAAgHgHQgUgVgNgBQgggDAagrIAThKIg8APIAqhFQAYgOAUgHQARgFASgIQAHgjALgqIA4jOQALgrAHggQAChIAckqQAmg2ArgjQAjgdAfACQA7ASAcA9QAHAPADARQARBKgkA/QgIArgmBPQgBAlgLAyQgLBGgfBKQAAACgBADIgBACQgfBbg5BtQgxBpgPAlIgCAEQhHBageAdIgIAGg");
	this.shape_218.setTransform(712.4093,223.5435);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#FFFFFF").s().p("AimIWQgUgVgNgBQgggDAagrIAThKIg8APIAqhFQAYgOAUgHQARgFASgIQAHgjALgqIA4jOQALgrAHggQAChIAckqQAmg2ArgjQAjgdAfACQA7ASAcA9QAHAPADARQARBKgkA/QgIArgmBPQgBAlgLAyQgLBGgfBKIgBAFIgBACQgfBbg5BtQgxBpgPAlIgCAEQhHBageAdIgIAGIgIACQgIAAgHgHg");
	this.shape_219.setTransform(712.4093,223.5435);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f().s("#000000").ss(1,1,1).p("AiPIfQgIAAgHgGQgVgVgMgBQgggBAYgsIARhLIg7ARIAnhGQAYgPAUgHQAQgGATgJQAFgjALgrQAVhVAgh6QAMgrAGggQAChJAakqQAng2AqgjQAjgdAfACQA7ARAcA9QAGAPAFARQAQBLgjA+QgIArglBPQgCAlgKAyQgLBHgeBKQgBABAAADIgBACQgeBbg3BuQgwBqgNAkQgBADgBACQhEBcgdAeIgIAGg");
	this.shape_220.setTransform(712.9118,223.7713);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#FFFFFF").s().p("AieIZQgVgVgMgBQgggBAYgsIARhLIg7ARIAnhGQAYgPAUgHQAQgGATgJQAFgjALgrQAVhVAgh6QAMgrAGggQAChJAakqQAng2AqgjQAjgdAfACQA7ARAcA9QAGAPAFARQAQBLgjA+QgIArglBPQgCAlgKAyQgLBHgeBKIgBAEIgBACQgeBbg3BuQgwBqgNAkIgCAFQhEBcgdAeIgIAGIgIACQgIAAgHgGg");
	this.shape_221.setTransform(712.9118,223.7713);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f().s("#000000").ss(1,1,1).p("AiHIiQgHAAgIgHQgVgUgMAAQgggBAXgsIAOhLIg7ASIAmhHQAYgQATgIQAQgGATgKQAFgjAKgrQAThWAfh7QALgrAHghQABhIAZkqQAmg2ArgkQAigdAfACQA8AQAcA+QAHAPAEAQQAQBLgjA/QgHArglBPQgBAlgLAyQgKBGgeBKIgBAFIAAACQgeBbg1BuQguBrgMAlIgBAEQhBBegdAeIgIAHg");
	this.shape_222.setTransform(713.3893,223.9963);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#FFFFFF").s().p("AiWIbQgVgUgMAAQgggBAXgsIAOhLIg7ASIAmhHQAYgQATgIIAjgQQAFgjAKgrQAThWAfh7IAShMQABhIAZkqQAmg2ArgkQAigdAfACQA8AQAcA+QAHAPAEAQQAQBLgjA/QgHArglBPQgBAlgLAyQgKBGgeBKIgBAFIAAACQgeBbg1BuQguBrgMAlIgBAEQhBBegdAeIgIAHIgIADQgHAAgIgHg");
	this.shape_223.setTransform(713.3893,223.9963);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f().s("#000000").ss(1,1,1).p("Ah+IkQgIAAgIgGQgVgUgNAAQggABAWguIAMhLIg6AUIAjhIQAYgRATgIQAQgHATgKQAEgkAJgrQAShWAeh9QAKgrAHghQABhIAXkqQAng3AqgjQAigdAfABQA8AQAcA+QAHAPAEAQQARBLgjA+QgHAsgkBPQgCAlgKAyQgJBGgeBKQgBACAAACIgBACQgdBdgyBtQgsBsgLAlIgBAEQg+BggcAfIgHAHg");
	this.shape_224.setTransform(713.8889,224.1983);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#FFFFFF").s().p("AiOIeQgVgUgNAAQggABAWguIAMhLIg6AUIAjhIQAYgRATgIIAjgRQAEgkAJgrQAShWAeh9IARhMQABhIAXkqQAng3AqgjQAigdAfABQA8AQAcA+QAHAPAEAQQARBLgjA+QgHAsgkBPQgCAlgKAyQgJBGgeBKIgBAEIgBACQgdBdgyBtQgsBsgLAlIgBAEQg+BggcAfIgHAHIgIADQgIAAgIgGg");
	this.shape_225.setTransform(713.8889,224.1983);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f().s("#000000").ss(1,1,1).p("Ah3IlQgHAAgIgFQgWgTgNAAQggACAVgvIAKhLIg6AWIAhhJQAYgTATgJQAQgHATgLQACgkAJgrQAQhWAdh+IARhMQAAhJAWkqQAmg3AqgjQAjgeAfACQA7AQAdA9QAHAPAEAQQARBLgjA+QgGAsgkBPQgBAlgKAyQgKBHgdBJIgBAEIAAACQgdBdgwBuQgpBsgKAlIgCAFQg7BhgaAgQgEAFgEACg");
	this.shape_226.setTransform(714.4167,224.4188);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#FFFFFF").s().p("AiGIgQgWgTgNAAQggACAVgvIAKhLIg6AWIAhhJQAYgTATgJQAQgHATgLQACgkAJgrQAQhWAdh+IARhMQAAhJAWkqQAmg3AqgjQAjgeAfACQA7AQAdA9QAHAPAEAQQARBLgjA+QgGAsgkBPQgBAlgKAyQgKBHgdBJIgBAEIAAACQgdBdgwBuQgpBsgKAlIgCAFQg7BhgaAgQgEAFgEACIgIADQgHAAgIgFg");
	this.shape_227.setTransform(714.4167,224.4188);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f().s("#000000").ss(1,1,1).p("AhuInQgIABgIgGQgWgSgNAAQggADATgvIAIhMIg5AYIAfhKQAXgUATgJQAQgIATgMQACgkAHgsQAPhWAbh/IARhNQAAhIAVkrQAlg3AqgjQAjgdAfABQA7AQAdA9QAHAPAEAQQASBLgjA+QgGArgkBQQAAAlgKAyQgJBHgdBJQgBACAAACQgBACABAAQgcBdguBuQgoBtgIAlIgBAFQg4BigaAhIgHAHg");
	this.shape_228.setTransform(714.9445,224.6055);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#FFFFFF").s().p("Ah+IiQgWgSgNAAQggADATgvIAIhMIg5AYIAfhKQAXgUATgJQAQgIATgMQACgkAHgsQAPhWAbh/IARhNQAAhIAVkrQAlg3AqgjQAjgdAfABQA7AQAdA9QAHAPAEAQQASBLgjA+QgGArgkBQQAAAlgKAyQgJBHgdBJIgBAEIAAACQgcBdguBuQgoBtgIAlIgBAFQg4BigaAhIgHAHIgIAEIgDAAQgGAAgHgFg");
	this.shape_229.setTransform(714.9445,224.6055);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f().s("#000000").ss(1,1,1).p("AhmIoQgIACgIgGQgXgSgNACQggADASgvIAGhMIg4AZIAchLQAXgVATgKQAPgIATgMQABglAHgrQAMhXAbiAQAJgrAIgiQAAhIASksQAmg3AqgjQAigeAfABQA8AQAdA9IALAfQASBLgiA+QgHAsgiBPQgBAmgKAyQgJBGgcBJIgBAEIAAACQgaBdgtBvQgmBtgGAlIgCAFQg1BkgYAhIgHAIg");
	this.shape_230.setTransform(715.4836,224.7625);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#FFFFFF").s().p("Ah2IkQgXgSgNACQggADASgvIAGhMIg4AZIAchLQAXgVATgKQAPgIATgMQABglAHgrQAMhXAbiAIARhNQAAhIASksQAmg3AqgjQAigeAfABQA8AQAdA9IALAfQASBLgiA+QgHAsgiBPQgBAmgKAyQgJBGgcBJIgBAEIAAACQgaBdgtBvQgmBtgGAlIgCAFQg1BkgYAhIgHAIIgIADIgEABQgGAAgGgFg");
	this.shape_231.setTransform(715.4836,224.7625);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f().s("#000000").ss(1,1,1).p("AheIqQgIABgIgFQgYgRgMACQggAEAQgwIAEhMIg4AbIAbhMQAWgWATgKQAPgIATgNQAAgmAGgrQALhXAZiBIAQhOQAAhIARkrQAmg4AqgjQAigfAfACQA7AQAeA8QAHAPAEARQATBKgjA+QgGAsgiBQQAAAlgKAyQgIBHgcBIQgBACAAACIgBACQgaBdgpBvQglBugFAlQgBADAAACQgyBlgYAjIgGAHg");
	this.shape_232.setTransform(716.0093,224.9298);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#FFFFFF").s().p("AhuImQgYgRgMACQggAEAQgwIAEhMIg4AbIAbhMQAWgWATgKQAPgIATgNQAAgmAGgrQALhXAZiBIAQhOQAAhIARkrQAmg4AqgjQAigfAfACQA7AQAeA8QAHAPAEARQATBKgjA+QgGAsgiBQQAAAlgKAyQgIBHgcBIIgBAEIgBACQgaBdgpBvQglBugFAlIgBAFQgyBlgYAjIgGAHIgIAEIgDAAQgGAAgHgEg");
	this.shape_233.setTransform(716.0093,224.9298);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f().s("#000000").ss(1,1,1).p("AhWIrQgHACgJgFQgYgQgMACQggAFAPgxIABhMIg3AdIAYhNQAWgXASgKQAPgJATgOQAAgmAFgrQAKhXAXiCQAJgrAHgkQgBhIAQkrQAng4AogkQAigeAfABQA8AQAdA8QAHAPAFARQATBKgjA+QgGAsghBQQAAAlgKAyQgIBIgbBHQgBACAAADIgBACQgYBdgoBvQgjBugDAlQgBADAAACQgvBngXAiQgDAGgDACg");
	this.shape_234.setTransform(716.5624,225.0657);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#FFFFFF").s().p("AhmIoQgYgQgMACQggAFAPgxIABhMIg3AdIAYhNQAWgXASgKQAPgJATgOQAAgmAFgrQAKhXAXiCIAQhPQgBhIAQkrQAng4AogkQAigeAfABQA8AQAdA8QAHAPAFARQATBKgjA+QgGAsghBQQAAAlgKAyQgIBIgbBHIgBAFIgBACQgYBdgoBvQgjBugDAlIgBAFQgvBngXAiQgDAGgDACIgIAEIgDABQgGAAgHgEg");
	this.shape_235.setTransform(716.5624,225.0657);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f().s("#000000").ss(1,1,1).p("AhOItQgHABgJgEQgYgPgNACQgfAGANgxIgBhMIg2AeIAWhNQAWgYARgLQAPgKATgOQgCgmAFgsQAIhXAWiDQAJgsAHgjQgBhIAOksQAmg3ApgkQAigfAfABQA7AQAeA8QAHAPAFAQQATBLgiA+QgGAsghBQQAAAlgJAyQgIBIgbBHQgBACAAACIAAACQgYBdgmBvQghBvgDAlIgBAFQgqBogWAkIgGAIg");
	this.shape_236.setTransform(717.1156,225.1922);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#FFFFFF").s().p("AheIqQgYgPgNACQgfAGANgxIgBhMIg2AeIAWhNQAWgYARgLQAPgKATgOQgCgmAFgsQAIhXAWiDIAQhPQgBhIAOksQAmg3ApgkQAigfAfABQA7AQAeA8QAHAPAFAQQATBLgiA+QgGAsghBQQAAAlgJAyQgIBIgbBHIgBAEIAAACQgYBdgmBvQghBvgDAlIgBAFQgqBogWAkIgGAIIgIAEIgDAAQgGAAgHgDg");
	this.shape_237.setTransform(717.1156,225.1922);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f().s("#000000").ss(1,1,1).p("AhFIuQgIABgJgEQgYgOgNACQgfAHAMgxIgEhMIg0AfIAThNQAVgaASgLQAOgKATgPQgDgmAEgsQAHhXAUiEQAIgrAIglQgChIANksQAmg3AoglQAigeAfABQA8APAeA8QAHAPAFARQATBKgiA+QgGAsggBQQAAAlgJAzQgHBGgbBIIgBAEIAAACQgXBdgjBwQggBwgBAkQgBADAAACQgoBpgUAkIgGAIg");
	this.shape_238.setTransform(717.6938,225.3183);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#FFFFFF").s().p("AhWIrQgYgOgNACQgfAHAMgxIgEhMIg0AfIAThNQAVgaASgLQAOgKATgPQgDgmAEgsQAHhXAUiEQAIgrAIglQgChIANksQAmg3AoglQAigeAfABQA8APAeA8QAHAPAFARQATBKgiA+QgGAsggBQQAAAlgJAzQgHBGgbBIIgBAEIAAACQgXBdgjBwQggBwgBAkIgBAFQgoBpgUAkIgGAIIgHAFIgEAAQgGAAgHgDg");
	this.shape_239.setTransform(717.6938,225.3183);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f().s("#000000").ss(1,1,1).p("Ag9IuQgIADgIgFQgagOgMADQgfAIAKgxIgFhMIg0AhIARhOQAVgbARgMQAOgKASgQQgDgmADgsQAFhYATiFQAIgrAHgkQgChJAMksQAmg3AoglQAigeAeABQA8AOAfA9QAHAOAEARQAUBKgiA+QgFAsggBQQABAlgJAzQgHBHgbBHQAAACAAACIgBACQgWBeghBvQgdBwgBAkQAAAEAAABQglBqgTAlIgGAJg");
	this.shape_240.setTransform(718.2337,225.4651);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#FFFFFF").s().p("AhNIsQgagOgMADQgfAIAKgxIgFhMIg0AhIARhOQAVgbARgMQAOgKASgQQgDgmADgsQAFhYATiFIAPhPQgChJAMksQAmg3AoglQAigeAeABQA8AOAfA9QAHAOAEARQAUBKgiA+QgFAsggBQQABAlgJAzQgHBHgbBHIAAAEIgBACQgWBeghBvQgdBwgBAkIAAAFQglBqgTAlIgGAJIgHAEIgFABQgGAAgFgDg");
	this.shape_241.setTransform(718.2337,225.4651);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f().s("#000000").ss(1,1,1).p("Ag1IvQgIADgJgEQgZgOgNAEQgeAJAJgyIgIhMIgzAjIAPhPQAUgbARgNQAOgKASgRQgFgnADgsQADhXASiGQAHgsAHgkQgChIAKksQAmg4AoglQAigeAeAAQA8APAfA8QAHAPAFAQQATBKghA/QgFArgfBQQABAmgJAyQgHBIgaBGIgBAEIAAACQgVBegfBvQgcBxABAkQAAADAAACQghBrgTAlIgFAJg");
	this.shape_242.setTransform(718.8371,225.5477);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#FFFFFF").s().p("AhGIuQgZgOgNAEQgeAJAJgyIgIhMIgzAjIAPhPQAUgbARgNQAOgKASgRQgFgnADgsQADhXASiGQAHgsAHgkQgChIAKksQAmg4AoglQAigeAeAAQA8APAfA8QAHAPAFAQQATBKghA/QgFArgfBQQABAmgJAyQgHBIgaBGIgBAEIAAACQgVBegfBvQgcBxABAkIAAAFQghBrgTAlIgFAJIgHAEIgGABQgFAAgGgCg");
	this.shape_243.setTransform(718.8371,225.5477);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f().s("#000000").ss(1,1,1).p("AgtIwQgIACgJgDQgagNgMAEQgfAKAIgyIgKhMIgyAkIANhPQATgcAQgNQAOgLASgRQgFgnABgsQAChYARiHQAGgrAIglQgDhJAJksQAlg4AoglQAhgeAfAAQA8APAfA8QAHAOAFARQAUBKghA+QgFAsgeBQQABAlgJAzQgGBIgaBFIgBAFIAAACQgUBegeBvQgZBxACAkQAAADAAABQgeBsgRAmQgCAGgEADg");
	this.shape_244.setTransform(719.4156,225.6267);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#FFFFFF").s().p("Ag+IvQgagNgMAEQgfAKAIgyIgKhMIgyAkIANhPQATgcAQgNQAOgLASgRQgFgnABgsQAChYARiHQAGgrAIglQgDhJAJksQAlg4AoglQAhgeAfAAQA8APAfA8QAHAOAFARQAUBKghA+QgFAsgeBQQABAlgJAzQgGBIgaBFIgBAFIAAACQgUBegeBvQgZBxACAkIAAAEQgeBsgRAmQgCAGgEADIgGAFIgHABQgEAAgGgCg");
	this.shape_245.setTransform(719.4156,225.6267);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f().s("#000000").ss(1,1,1).p("AgmIwQgGADgKgDQgbgLgLADQgfALAHgyIgNhMIgwAmIAKhPQASgeAQgNQAOgLARgSQgGgoABgsQABhXAOiIQAGgsAIglQgDhIAHktQAlg4AoglQAhgeAfAAQA8AOAfA8QAIAPAEAQQAVBKghA+QgFAsgeBQQABAmgIAzQgGBGgZBGQgBACAAADIgBACQgTBegbBvQgXByADAjIAAAFQgbBsgQAmIgFAJg");
	this.shape_246.setTransform(720.0178,225.6942);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#FFFFFF").s().p("Ag2IwQgbgLgLADQgfALAHgyIgNhMIgwAmIAKhPQASgeAQgNQAOgLARgSQgGgoABgsQABhXAOiIQAGgsAIglQgDhIAHktQAlg4AoglQAhgeAfAAQA8AOAfA8QAIAPAEAQQAVBKghA+QgFAsgeBQQABAmgIAzQgGBGgZBGIgBAFIgBACQgTBegbBvQgXByADAjIAAAFQgbBsgQAmIgFAJIgHAFIgGABQgFAAgFgBg");
	this.shape_247.setTransform(720.0178,225.6942);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f().s("#000000").ss(1,1,1).p("AgdIxQgHADgJgDQgcgLgLAEQgeAMAFgzIgPhKIgwAnIAJhQQARgfAQgNQANgLARgUQgHgnAAgsQgBhXANiJQAGgsAIgmQgDhIAFktQAlg4ApglQAggfAfAAQA8APAfA7QAHAPAFAQQAVBKghA+QgEAsgeBQQACAmgIAzQgGBHgZBFIgBAFIAAACQgTBegZBvQgVByAFAjIAAAFQgYBtgPAmIgFAJQgDAFgDABg");
	this.shape_248.setTransform(720.5965,225.7496);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#FFFFFF").s().p("AgtIwQgcgKgLAEQgeAMAFgzIgPhKIgwAmIAJhPQARgfAQgNQANgLARgUQgHgnAAgsQgBhXANiJQAGgsAIgmQgDhIAFktQAlg4ApglQAggfAfAAQA8APAfA7QAHAPAFAQQAVBJghA/QgEAsgeBQQACAmgIAzQgGBHgZBFIgBAFIAAACQgTBegZBvQgVByAFAjIAAAEQgYBugPAmIgFAJQgDAFgDAAQgEACgEAAIgIgCg");
	this.shape_249.setTransform(720.5965,225.7496);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f().s("#000000").ss(1,1,1).p("AgWIwQgGAEgKgDQgbgKgMAEQgeANAEgzIgRhKIguAoIAFhPQARggAPgOQANgMARgTQgIgogBgsQgDhXAMiKQAGgrAHgnQgDhIAEktQAlg4AogmQAhgeAegBQA8APAgA7QAHAPAFAQQAVBJggA/QgFArgcBRQABAmgIAzQgGBHgYBFQgBACAAACIAAACQgSBfgXBuQgSByAFAjIAAAFQgVBugNAnIgEAJg");
	this.shape_250.setTransform(721.2252,225.8067);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#FFFFFF").s().p("AgmIxQgbgKgMAEQgeANAEgzIgRhKIguAoIAFhPQARggAPgOQANgMARgTQgIgogBgsQgDhXAMiKQAGgrAHgnQgDhIAEktQAlg4AogmQAhgeAegBQA8APAgA7QAHAPAFAQQAVBJggA/QgFArgcBRQABAmgIAzQgGBHgYBFIgBAEIAAACIgpDNQgSByAFAjIAAAFQgVBugNAnIgEAJIgHAFQgDADgFAAIgIgCg");
	this.shape_251.setTransform(721.2252,225.8067);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f().s("#000000").ss(1,1,1).p("AgOIwQgGAEgKgDQgcgJgLAFQgdANABgyIgShKIguApIAEhPQAPghAQgOQAMgMARgVQgJgogCgsQgEhXAKiKQAFgsAIgnQgEhIADktQAkg5AoglQAhgfAeAAQA8ANAgA8QAHAPAGAQQAUBKggA+QgDAsgdBQQACAmgIAzQgFBHgZBFQAAACAAACQgBACABAAIgmDNQgRBzAHAiIAAAFQgSBugLAnIgFAKg");
	this.shape_252.setTransform(721.8252,225.8639);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#FFFFFF").s().p("AgeIxQgcgJgLAFQgdANABgyIgShKIguApIAEhPQAPghAQgOQAMgMARgVQgJgogCgsQgEhXAKiKQAFgsAIgnQgEhIADktQAkg5AoglQAhgfAeAAQA8ANAgA8QAHAPAGAQQAUBKggA+QgDAsgdBQQACAmgIAzQgFBHgZBFIAAAEIAAACIgmDNQgRBzAHAiIAAAFQgSBugLAnIgFAKIgGAFQgDADgFAAIgIgCg");
	this.shape_253.setTransform(721.8252,225.8639);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f().s("#000000").ss(1,1,1).p("AgGIwQgHAEgJgCQgcgIgLAFQgdAOAAgzIgVhJIgsArIABhQQAPghAPgPQAMgMAQgWQgKgogCgsQgGhXAJiLQAEgsAIgnQgEhJABksQAkg5ApgmQAggfAeAAQA8ANAgA8QAIAPAFAQQAVBJggA/QgDArgcBRQACAlgIA0QgFBHgYBEIgBAFIAAACQgPBegTBvQgPBzAIAhQAAADAAACQgOBugMAoQgBAGgCADg");
	this.shape_254.setTransform(722.445,225.8727);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#FFFFFF").s().p("AgWIyQgcgIgLAFQgdAOAAgzIgVhJIgsArIABhQQAPghAPgPQAMgMAQgWQgKgogCgsQgGhXAJiLQAEgsAIgnQgEhJABksQAkg5ApgmQAggfAeAAQA8ANAgA8QAIAPAFAQQAVBJggA/QgDArgcBRQACAlgIA0QgFBHgYBEIgBAFIAAACIgiDNQgPBzAIAhIAAAFQgOBugMAoQgBAGgCADIgGAGQgFADgFAAIgGgBg");
	this.shape_255.setTransform(722.445,225.8727);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f().s("#000000").ss(1,1,1).p("AhvIlQgIABgIgEQgagOgMACQgfAGAMgxIgChMIg1AfIAUhNQAWgcASgLQAPgJAUgQQgBgpAHgsQAOhWAniGQAPgpAPglQAMhHAhkcQAog2AqgjQAkgcAeACQA8ARAbA+QAHAPADAQQAQBLgkBAQgJArgkBUQgFAngVA0QgUBFgnA9IgCAFIAAACQgkBYgrBoQgoBsABAkQgBADAAABQgpBogVAkIgGAIg");
	this.shape_256.setTransform(712.9712,224.3622);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#FFFFFF").s().p("Ah/IiQgagOgMACQgfAGAMgxIgChMIg1AfIAUhNQAWgcASgLQAPgJAUgQQgBgpAHgsQAOhWAniGQAPgpAPglQAMhHAhkcQAog2AqgjQAkgcAeACQA8ARAbA+QAHAPADAQQAQBLgkBAQgJArgkBUQgFAngVA0QgUBFgnA9IgCAFIAAACIhPDAQgoBsABAkIgBAEQgpBogVAkIgGAIIgHAFIgEAAQgGAAgGgDg");
	this.shape_257.setTransform(712.9712,224.3622);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f().s("#000000").ss(1,1,1).p("AjYIFQgHAAgIgHQgVgVgMAAQgggBAYgtIAQhKIg7ARIAmhGQAbgVAUgGQARgGAXgKQAIgpARgoQAghRBEh5QAXgmAXggQAahDA9kIQAsgzAtgfQAmgaAeAEQA6AWAXA/QAFAPADARQAKBMgpBBQgMAqgwBXQgLAlgkAzQgjA+gzA1IgDAEQgBABAAAAQg2BPhABcQhABhgIAiQgBADgBACQhBBbgdAeIgIAGg");
	this.shape_258.setTransform(704.357,220.9233);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#FFFFFF").s().p("AjnH+QgVgVgMAAQgggBAYgtIAQhKIg7ARIAmhGQAbgVAUgGQARgGAXgKQAIgpARgoQAghRBEh5QAXgmAXggQAahDA9kIQAsgzAtgfQAmgaAeAEQA6AWAXA/QAFAPADARQAKBMgpBBQgMAqgwBXQgLAlgkAzQgjA+gzA1IgDAEIgBABIh2CrQhABhgIAiIgCAFQhBBbgdAeIgIAGIgIADQgHAAgIgHg");
	this.shape_259.setTransform(704.357,220.9233);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f().s("#000000").ss(1,1,1).p("Ak6HSQgIgCgFgIQgQgZgMgDQgfgJAigmIAihEIg+ADIA2g7QAfgNAVgCQARgBAYgFQARglAagkQAxhHBdhnQAfghAcgaQApg8BUjxQAvgvAwgcQAngYAeAGQA3AaATBBQAFAQABARQAGBMgwBCQgQAog9BYQgSAkgxAsQgvA2g+ApQgCABgCACIgBACQhHBAhTBMQhTBQgQAgIgDAEQhVBJgkAWIgJAFg");
	this.shape_260.setTransform(696.9785,215.6057);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#FFFFFF").s().p("Ak6HSQgIgCgFgIQgQgZgMgDQgfgJAigmIAihEIg+ADIA2g7QAfgNAVgCQARgBAYgFQARglAagkQAxhHBdhnQAfghAcgaQApg8BUjxQAvgvAwgcQAngYAeAGQA3AaATBBQAFAQABARQAGBMgwBCQgQAog9BYQgSAkgxAsQgvA2g+ApIgEADIgBACIiaCMQhTBQgQAgIgDAEQhVBJgkAWIgJAFg");
	this.shape_261.setTransform(696.9785,215.6057);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f().s("#000000").ss(1,1,1).p("AmMGPQgHgEgDgJQgJgcgLgGQgcgQAqgcIAxg7Ig8gMIBCgsQAhgFAUADQARADAYABQAZggAhgdQBAg7BxhQQAkgYAigUQA1gyBmjYQAygsAygZQAogVAeAIQA1AeAPBCQADAQAAARQAABNg1BBQgVAnhLBXQgYAgg+AlQg6AqhFAbQgCABgCACQgBAAgBABQhSAwhjA2QhjA8gXAcIgEADQhlAygnANIgLACg");
	this.shape_262.setTransform(690.39,208.7775);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#FFFFFF").s().p("AmMGPQgHgEgDgJQgJgcgLgGQgcgQAqgcIAxg7Ig8gMIBCgsQAhgFAUADQARADAYABQAZggAhgdQBAg7BxhQQAkgYAigUQA1gyBmjYQAygsAygZQAogVAeAIQA1AeAPBCQADAQAAARQAABNg1BBQgVAnhLBXQgYAgg+AlQg6AqhFAbIgEADIgCABQhSAwhjA2QhjA8gXAcIgEADQhlAygnANIgLACg");
	this.shape_263.setTransform(690.39,208.7775);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f().s("#000000").ss(1,1,1).p("AnKE+QgGgFgBgKQgCgdgJgJQgXgWAwgRIA9gtIg4gbIBMgbQAfAEAUAIQAQAGAWAHQAfgaAmgVQBNgrB/g1QApgQAlgLQA+glByjBQA2goAzgVQAqgTAcALQA0AhAKBDQABARAAARQgGBMg8BBQgYAlhaBUQgeAchJAZQhBAchKAMQgCAAgDABQgBABgBAAQhaAdhtAfQhuAkgeAWIgEACQhvAZgpADIgKgBg");
	this.shape_264.setTransform(684.9561,200.6699);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#FFFFFF").s().p("AnCFBIgIgDQgGgFgBgKQgCgdgJgJQgXgWAwgRIA9gtIg4gbIBMgbQAfAEAUAIQAQAGAWAHQAfgaAmgVQBNgrB/g1QApgQAlgLQA+glByjBQA2goAzgVQAqgTAcALQA0AhAKBDQABARAAARQgGBMg8BBQgYAlhaBUQgeAchJAZQhBAchKAMIgFABIgCABQhaAdhtAfQhuAkgeAWIgEACQhvAZgpADg");
	this.shape_265.setTransform(684.9561,200.6699);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f().s("#000000").ss(1,1,1).p("An2DeQgFgGACgKQAFgcgHgLQgRgbAygFIBHgdIgwgnIBQgIQAcALARAMQAOAKAUALQAkgSAqgMQBUgZCGgYQAtgGAmgEQBFgWB6ioQA5glA0gSQArgPAcANQAxAlAFBDQABARgCARQgLBMhDA+QgcAihqBQQgiAWhTALQhFAOhLgFQgCAAgDABIgCAAQhfAIhxAGQhzAKgiAPQgEABgBAAQhygCgpgHIgKgDg");
	this.shape_266.setTransform(681.426,192.1909);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#FFFFFF").s().p("AnmDnIgKgDIgGgGQgFgGACgKQAFgcgHgLQgRgbAygFIBHgdIgwgnIBQgIQAcALARAMQAOAKAUALQAkgSAqgMQBUgZCGgYQAtgGAmgEQBFgWB6ioQA5glA0gSQArgPAcANQAxAlAFBDQABARgCARQgLBMhDA+QgcAihqBQQgiAWhTALQhFAOhLgFIgFABIgCAAQhfAIhxAGQhzAKgiAPIgFABQhygCgpgHg");
	this.shape_267.setTransform(681.426,192.1909);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f().s("#000000").ss(1,1,1).p("AoLBLQgCgHADgJQAMgagEgNQgKgdAyAHIBLgLIglgyIBQAMQAXARAOAQQAMANAPAOQAngJAsgCQBXgFCIAGQAtACAmAFQBIgGB/iTQA7ggA1gOQAsgMAbAOQAvApgBBDQAAAQgDARQgRBKhJA+QggAfh6BHQgmARhYgHQhHgBhIgVQgCAAgDAAIgCAAQhegOhwgTQhzgQglAHQgDAAgCAAQhugegmgRIgJgFg");
	this.shape_268.setTransform(679.4353,187.8451);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#FFFFFF").s().p("ACYDGQhHgBhIgVIgFAAIgCAAQhegOhwgTQhzgQglAHIgFAAQhugegmgRIgJgFIgFgHQgCgHADgJQAMgagEgNQgKgdAyAHIBLgLIglgyIBQAMQAXARAOAQIAbAbQAngJAsgCQBXgFCIAGQAtACAmAFQBIgGB/iTQA7ggA1gOQAsgMAbAOQAvApgBBDQAAAQgDARQgRBKhJA+QggAfh6BHQgbAMg1AAQgVAAgZgCg");
	this.shape_269.setTransform(679.4353,187.8451);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f().s("#000000").ss(1,1,1).p("AoJhXQAAgIAFgIQASgXgBgMQgCggAvASIBLAIIgXg5IBKAeQASAWAJATQAIAPALASQApAAArAHQBWAOCDAkQArANAkANQBIAIB/h+QA9gdA3gKQAsgJAaARQAsArgFBEQgCAQgEAQQgVBJhSA6QgRAOg8AhQg0AbgrAPQgpAJhagYQhFgRhBgkQgCgBgDgBIgCAAQhagihpgsQhsgpgmgCIgFgBQhkg3ghgZQgFgEgCgEg");
	this.shape_270.setTransform(679.1487,184.9727);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#FFFFFF").s().p("ABuC5QhFgRhBgkIgFgCIgCAAQhagihpgsQhsgpgmgCIgFgBQhkg3ghgZQgFgEgCgEIgEgHQAAgIAFgIQASgXgBgMQgCggAvASIBLAIIgXg5IBKAeQASAWAJATIATAhQApAAArAHQBWAOCDAkQArANAkANQBIAIB/h+QA9gdA3gKQAsgJAaARQAsArgFBEQgCAQgEAQQgVBJhSA6QgRAOg8AhQg0AbgrAPQgMACgOAAQgoAAhBgRg");
	this.shape_271.setTransform(679.1487,184.9727);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f().s("#000000").ss(1,1,1).p("Anzi3QABgIAHgGQAYgSACgNQAFgfApAdIBIAaIgKg9IBBAvQALAZAFAVQAEARAGATQAoAIAoARQBRAhB3BAQAoAVAgAUQBEAYB+htQA/gYA3gGQAtgGAZATQAoAugKBCQgDAQgFAQQgaBIhZA3QgTAMhEAbQg6AXguAIQgqAChXgrQg/ggg6gxIgDgDQgCAAAAgBQhQg0hehDQhgg+glgMQgDgBgCgBQhThPgaggIgGgJg");
	this.shape_272.setTransform(680.8162,176.0568);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#FFFFFF").s().p("AA3DhQg/ggg6gxIgDgDIgCgBQhQg0hehDQhgg+glgMIgFgCQhThPgaggIgGgJIgBgIQABgIAHgGQAYgSACgNQAFgfApAdIBIAaIgKg9IBBAvQALAZAFAVIAKAkQAoAIAoARQBRAhB3BAQAoAVAgAUQBEAYB+htQA/gYA3gGQAtgGAZATQAoAugKBCQgDAQgFAQQgaBIhZA3QgTAMhEAbQg6AXguAIIgEAAQgqAAhTgpg");
	this.shape_273.setTransform(680.8162,176.0568);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f().s("#000000").ss(1,1,1).p("AnLkPQADgHAIgEQAbgMAFgMQANgdAhAmIA/AqIAGg9IAzA9QAEAbAAAVQAAARACATQAkARAkAaQBIAyBlBYQAiAeAaAaQA+AmB6hfQBBgSA3gDQAugCAXATQAlAxgPBCQgDAQgHAQQggBGhfAxQgUAKhLAVQhAAQgwABQgpgEhRg/Qg4gsgug9QgBgBgCgCQgBgBAAAAQhDhFhMhWQhQhTgigUIgEgDQg+hhgSglIgDgKg");
	this.shape_274.setTransform(684.3143,167.8601);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#FFFFFF").s().p("AgKD8Qg4gsgug9IgDgDIgBgBQhDhFhMhWQhQhTgigUIgEgDQg+hhgSglIgDgKIABgJQADgHAIgEQAbgMAFgMQANgdAhAmIA/AqIAGg9IAzA9QAEAbAAAVIACAkQAkARAkAaQBIAyBlBYQAiAeAaAaQA+AmB6hfQBBgSA3gDQAugCAXATQAlAxgPBCQgDAQgHAQQggBGhfAxQgUAKhLAVQhAAQgwABQgpgEhRg/g");
	this.shape_275.setTransform(684.3143,167.8601);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f().s("#000000").ss(1,1,1).p("AmTlQQAFgGAJgCQAdgFAHgKQAUgaAWAtIA0A4IAUg6IAjBIQgDAagFAUIgHAjQAgAZAdAhQA7BABQBtQAaAlAUAfQA0AyB2hTQBBgPA3ABQAuABAWAWQAiA0gUBAQgFAQgIAPQgkBDhnAsQgUAIhTAMQhFAJgwgGQgogMhGhPQgtg4gghFQgBgCgBgCIgCgCQgyhRg3hlQg8hjgcgbIgDgEQglhugIgpIgBgKg");
	this.shape_276.setTransform(689.3554,159.7338);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#FFFFFF").s().p("AAbFvQgogMhGhPQgtg4gghFIgCgEIgCgCQgyhRg3hlQg8hjgcgbIgDgEQglhugIgpIgBgKIADgIQAFgGAJgCQAdgFAHgKQAUgaAWAtIA0A4IAUg6IAjBIQgDAagFAUIgHAjQAgAZAdAhQA7BABQBtQAaAlAUAfQA0AyB2hTQBBgPA3ABQAuABAWAWQAiA0gUBAQgFAQgIAPQgkBDhnAsQgUAIhTAMQgpAGgiAAQgXAAgTgDg");
	this.shape_277.setTransform(689.3554,159.7338);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f().s("#000000").ss(1,1,1).p("AlNmFQAGgFAKAAQAdACAKgIQAZgUALAxIAkBDIAig0IARBPQgKAXgJATQgIAPgHAQQAZAfAVAnQArBMA2B7QASAqANAiQAnA8BxhKQBDgKA2AFQAuAFAUAWQAeA2gYBAQgGAPgJAPQgUAgg3AfQguAcgdAKQgVAGhZACQhIABgwgOQglgSg5hgQggg/gQhLQgBgCgBgDQAAgBgBgBQgehagghvQgkhugWghIgBgFQgKh0ACgpIACgKg");
	this.shape_278.setTransform(695.5793,153.2507);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#FFFFFF").s().p("AhBGJQglgSg5hgQggg/gQhLIgCgFIgBgCQgehagghvQgkhugWghIgBgFQgKh0ACgpIACgKIAEgHQAGgFAKAAQAdACAKgIQAZgUALAxIAkBDIAig0IARBPIgTAqIgPAfQAZAfAVAnQArBMA2B7QASAqANAiQAnA8BxhKQBDgKA2AFQAuAFAUAWQAeA2gYBAQgGAPgJAPQgUAgg3AfQguAcgdAKQgVAGhZACIgFABQhFAAgugOg");
	this.shape_279.setTransform(695.5793,153.2507);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f().s("#000000").ss(1,1,1).p("AjvmsQAHgDAJACQAdAJALgFQAdgOgCAzIAUBJIAtgqIgDBQQgOATgOARQgLANgKANQARAkAMAqQAZBUAZCDQAJAtAFAkQAaBDBshDQBDgGA2AKQAuAHASAYQAZA5gbA9IgRAdQgXAeg7AcQgxAZgfAGQgVAEhcgJQhNgIgugVQghgZgohsQgRhFAAhNQAAgCgBgDIAAgCQgKhfgGhzQgKhzgOgmQAAgDgBgCQAThzAMgoIAEgJg");
	this.shape_280.setTransform(701.2884,148.7465);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#FFFFFF").s().p("AgZGpQhNgIgugVQghgZgohsQgRhFAAhNIgBgFIAAgCQgKhfgGhzQgKhzgOgmIgBgFQAThzAMgoIAEgJIAGgGQAHgDAJACQAdAJALgFQAdgOgCAzIAUBJIAtgqIgDBQIgcAkIgVAaQARAkAMAqQAZBUAZCDQAJAtAFAkQAaBDBshDQBDgGA2AKQAuAHASAYQAZA5gbA9IgRAdQgXAeg7AcQgxAZgfAGQgGABgOAAQgeAAg/gGg");
	this.shape_281.setTransform(701.2884,148.7465);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f().s("#000000").ss(1,1,1).p("Ahtm+QAIgBAIAEQAZAQAMgDQAggGgNAxIABBMIA0geIgUBNQgTAOgRANIgbAUQAJAmADAsQAGBXgFCGQgCAtgCAlQALBHBog/QBDgBA2ANQAtALAQAZQAWA6ggA7QgIAPgLANQgZAdg+AXQg1AWgfAEQgWABhfgWQhOgTgsgcQgcgdgTh2QgChIAQhKQABgCAAgDQAAgCAAAAQALheAUhzQAQhzgFgoQAAgDABgCQAthsAWgjIAGgJg");
	this.shape_282.setTransform(704.3582,145.661);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#FFFFFF").s().p("AhOGqQhOgTgsgcQgcgdgTh2QgChIAQhKIABgFIAAgCQALheAUhzQAQhzgFgoIABgFQAthsAWgjIAGgJIAHgEQAIgBAIAEQAZAQAMgDQAggGgNAxIABBMIA0geIgUBNIgkAbIgbAUQAJAmADAsQAGBXgFCGIgEBSQALBHBog/QBDgBA2ANQAtALAQAZQAWA6ggA7QgIAPgLANQgZAdg+AXQg1AWgfAEIgDAAQgZAAhZgVg");
	this.shape_283.setTransform(704.3582,145.661);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f().s("#000000").ss(1,1,1).p("AAwm7QAIABAHAGQAUAVANAAQAgACgZAtIgRBJIA7gQIgnBGQgWAIgTAIQgQAHgOAGQAAAngHAsQgOBWghCBQgLAsgLAjQgEBIBmg8QBDAEA1ARQArANAPAbQASA7gkA5QgKAOgLAMQgbAbhCATQg3ASggAAQgVAAhhgkQhOgegogiQgWgiADh7QANhGAhhHQAAgBABgDIABgCQAfhZAuhsQAohtAFgoIACgFQBFheAegdIAIgHg");
	this.shape_284.setTransform(704.9436,144.3);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f("#FFFFFF").s().p("AhmGYQhOgegogjQgWghADh7QANhGAhhHIABgEIABgCQAfhaAuhrQAohsAFgpIACgFQBFheAegdIAIgHIAIgCQAIABAHAGQAUAVANAAQAgACgZAsIgRBKIA7gQIgnBFIgpARIgeANQAAAogHArQgOBXghCAQgLArgLAjQgEBJBmg8QBDAEA1AQQArAOAPAbQASA6gkA5QgKAPgLAMQgbAbhCATQg3ARggABQgVAAhhgkg");
	this.shape_285.setTransform(704.9436,144.3);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f().s("#000000").ss(1,1,1).p("AC8mmQAIADAFAHQAPAaAMADQAeAKgiAkIgjBEIA+gBIg3A6QgWACgVADQgRADgOACQgJAngRAoQggBRg+B2QgUApgSAfQgUBFBng5QBDAIAzAVQArAQAMAcQAOA8gpA3QgJANgNALQgdAZhFAOQg5ANgggCQgVgChggzQhMgqgjgoQgQgkAah8QAchBAvg+QABgBABgCQABgCAAAAQAzhSBFheQA/hiAOgmIACgEQBchLAjgVIAKgFg");
	this.shape_286.setTransform(706.557,144.7133);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#FFFFFF").s().p("AgQGmQgVgChggzQhMgqgjgoQgQgkAah8QAchBAvg+IACgDIABgCQAzhSBFheQA/hiAOgmIACgEQBchLAjgVIAKgFIAIAAQAIADAFAHQAPAaAMADQAeAKgiAkIgjBEIA+gBIg3A6QgWACgVADIgfAFQgJAngRAoQggBRg+B2IgmBIQgUBFBng5QBDAIAzAVQArAQAMAcQAOA8gpA3QgJANgNALQgdAZhFAOQgxAMgeAAIgKgBg");
	this.shape_287.setTransform(706.557,144.7133);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_193},{t:this.shape_192}]}).to({state:[{t:this.shape_195},{t:this.shape_194}]},1).to({state:[{t:this.shape_197},{t:this.shape_196}]},1).to({state:[{t:this.shape_199},{t:this.shape_198}]},1).to({state:[{t:this.shape_201},{t:this.shape_200}]},1).to({state:[{t:this.shape_203},{t:this.shape_202}]},1).to({state:[{t:this.shape_205},{t:this.shape_204}]},1).to({state:[{t:this.shape_207},{t:this.shape_206}]},1).to({state:[{t:this.shape_209},{t:this.shape_208}]},1).to({state:[{t:this.shape_211},{t:this.shape_210}]},1).to({state:[{t:this.shape_213},{t:this.shape_212}]},1).to({state:[{t:this.shape_215},{t:this.shape_214}]},1).to({state:[{t:this.shape_217},{t:this.shape_216}]},1).to({state:[{t:this.shape_219},{t:this.shape_218}]},1).to({state:[{t:this.shape_221},{t:this.shape_220}]},1).to({state:[{t:this.shape_223},{t:this.shape_222}]},1).to({state:[{t:this.shape_225},{t:this.shape_224}]},1).to({state:[{t:this.shape_227},{t:this.shape_226}]},1).to({state:[{t:this.shape_229},{t:this.shape_228}]},1).to({state:[{t:this.shape_231},{t:this.shape_230}]},1).to({state:[{t:this.shape_233},{t:this.shape_232}]},1).to({state:[{t:this.shape_235},{t:this.shape_234}]},1).to({state:[{t:this.shape_237},{t:this.shape_236}]},1).to({state:[{t:this.shape_239},{t:this.shape_238}]},1).to({state:[{t:this.shape_241},{t:this.shape_240}]},1).to({state:[{t:this.shape_243},{t:this.shape_242}]},1).to({state:[{t:this.shape_245},{t:this.shape_244}]},1).to({state:[{t:this.shape_247},{t:this.shape_246}]},1).to({state:[{t:this.shape_249},{t:this.shape_248}]},1).to({state:[{t:this.shape_251},{t:this.shape_250}]},1).to({state:[{t:this.shape_253},{t:this.shape_252}]},1).to({state:[{t:this.shape_255},{t:this.shape_254}]},1).to({state:[{t:this.shape_257},{t:this.shape_256}]},1).to({state:[{t:this.shape_259},{t:this.shape_258}]},1).to({state:[{t:this.shape_261},{t:this.shape_260}]},1).to({state:[{t:this.shape_263},{t:this.shape_262}]},1).to({state:[{t:this.shape_265},{t:this.shape_264}]},1).to({state:[{t:this.shape_267},{t:this.shape_266}]},1).to({state:[{t:this.shape_269},{t:this.shape_268}]},1).to({state:[{t:this.shape_271},{t:this.shape_270}]},1).to({state:[{t:this.shape_273},{t:this.shape_272}]},1).to({state:[{t:this.shape_275},{t:this.shape_274}]},1).to({state:[{t:this.shape_277},{t:this.shape_276}]},1).to({state:[{t:this.shape_279},{t:this.shape_278}]},1).to({state:[{t:this.shape_281},{t:this.shape_280}]},1).to({state:[{t:this.shape_283},{t:this.shape_282}]},1).to({state:[{t:this.shape_285},{t:this.shape_284}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).to({state:[{t:this.shape_287},{t:this.shape_286}]},1).wait(1));

	// Голова
	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f().s("#000000").ss(1,1,1).p("AhxgnIhmgTQgFgSgBgPQgHhNBLgYQARgFAUAEQAuAHAngfQAxgpA0AjQgUBKBLgtQBLgtAUBNQAFATgDAWQgMBwgyBcQgOAagdgCQgTgDgTgDQgaBSg9A1QgHAFgLgCQg7gJg6gBQgBgBgBgBQgFgMADgMQAGgZAFgZQAFgVAEgVIgdgQQAAgIACgHQAPg+Aag5gAAQAPIAbgyQAJgDAJAAQAJAAACABQACACAEAGQAEAGAAACIgCARIgLAMIglAOgAiBBnIgUgNQAUhTAOgWQAIgPACgNQAAgCAAgRQAAgOAZgDQAHgBAKADQAMAEANABQAGAAAagEQANgCADAJQAEAOABAIQABALgDAQQgBALgFAQQgDAPADAKQACAJAFANQADALgCAIQgBABADAVQACAOgLAGQgIAFgOAJQgLAGgNgCQgTgCgSABIgagGIgRgLIAAgJg");
	this.shape_288.setTransform(748.7868,114.053);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#FFFFFF").s().p("AgEBrQgTgCgSABIgagGIgRgLIAAgKIgLgDIgUgNQAUhRAOgYQAIgPACgNIAAgTQAAgOAZgDQAHAAAKADQAMADANABQAFABAagFQAOgCADAKQAEANABAJQABALgDAPQgBALgFASQgDAOADAKIAHAWQADALgCAHIACAWQACAOgLAGIgXAOQgJAFgKAAIgEAAgAAygLIAbgzQAJgCAJgBQAJAAACACIAGAHQAEAGAAACIgCARIgLANIglAPg");
	this.shape_289.setTransform(745.375,116.7364);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#000000").s().p("AgaDvQg7gJg6gBIgCgCQgFgMADgMIALgyIAJgqIgdgQIACgPQAPg+Aag5IhmgTQgFgSgBgPQgHhNBLgYQARgFAUAEQAuAHAngfQAxgpA0AjQgUBKBLgtQBLgtAUBNQAFATgDAWQgMBwgyBcQgOAagdgCIgmgGQgaBSg9A1QgFAEgHAAIgGgBgAgmCFQANACALgGIAWgOQALgGgCgOIgCgWQACgIgDgLIgHgWQgDgKADgPQAFgQABgLQADgQgBgLQgBgIgEgOQgDgJgNACQgaAEgGAAQgNgBgMgEQgKgDgHABQgZADAAAOIAAATQgCANgIAPQgOAWgUBTIAUANIALADIAAAJIARALIAaAGIAMAAIAZABgAArgjIgbAyIAQAHIAlgOIALgMIACgRQAAgCgEgGIgGgIQgCgBgJAAQgJAAgJADg");
	this.shape_290.setTransform(748.7868,114.053);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_290},{t:this.shape_289},{t:this.shape_288}]}).wait(80));

	// Шея
	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f().s("#000000").ss(1,1,1).p("AiwCSQBPARAjAGQAbAFA8gFQA8gFAXgIQATgGAbgRIAXgQIgcgRQgegRgLgCQgQgEgKgDIg7jEIhBgxIgtAaIghAkIgUA1IgKAnQAIAJAHAMQAPAZAAATQAAAdgRAhg");
	this.shape_291.setTransform(764.55,135.8066);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#FEFEFE").s().p("Ag9CpIhzgXIAngkQAQghAAgdQAAgTgOgZQgIgMgHgJIAKgnIATg1IAigkIAugaIBAAxIA7DEIAaAHQALACAdARIAdARIgXAQQgcARgSAGQgXAIg8AFQgfADgXAAQgUAAgMgDg");
	this.shape_292.setTransform(764.55,135.8066);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_292},{t:this.shape_291}]}).wait(80));

	// каркас_футболка
	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f().s("#000000").ss(1,1,1).p("AGQE4QAxBiAuBUQgWgdgfgJQgzgOhjA0QhtAujXBGQjUA8hTg+QhEgfgYguQABguABg6IAEkJQgGguAAAAQgehmABAAQgnhcgGgQQgCgCABAAQADgRARgQQAYgaAZhmQAZhPgThMQgHhBg+iAQANgUA1AEQAzAEELgRQBOgKBhANQBiANALAaQgUAHgdA+QgtBdA6BeQAHAYAkBhIBpEVQAOAjAJAWIBGChQAJATAGANg");
	this.shape_293.setTransform(785.4688,210.7751);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYguIAChoIAEkJIgGguIgdhmIgthsIgBgCQADgRARgQQAYgaAZhmQAZhPgThMQgHhBg+iAQANgUA1AEQAzAEELgRQBOgKBhANQBiANALAaQgUAHgdA+QgtBdA6BeQAHAYAkBhIBpEVIAXA5IBGChIAPAgQAxBiAuBUQgWgdgfgJQgzgOhjA0QhtAujXBGQhoAehJAAQhMAAgqggg");
	this.shape_294.setTransform(785.4688,210.7751);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAwBhAvBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjTA8hTg+QhEgfgYguQAAguABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQANAjAJAWIBHChQAIAUAGANg");
	this.shape_295.setTransform(785.425,210.7751);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#FFFFFF").s().p("AlGJgQhEgfgYguIABhoIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBHChIAOAhQAwBhAvBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQhoAehJAAQhLAAgqggg");
	this.shape_296.setTransform(785.425,210.7751);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjTA8hTg+QhEgfgYguQAAguABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQANAjAJAWIBHChQAIAUAGANg");
	this.shape_297.setTransform(785.425,210.7751);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#FFFFFF").s().p("AlGJgQhEgfgYguIABhoIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBHChIAOAhQAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQhoAehJAAQhLAAgqggg");
	this.shape_298.setTransform(785.425,210.7751);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjTA8hTg+QhEgfgZguIAChoIAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQANAjAJAWQAvBrAXA2QAJAUAGANg");
	this.shape_299.setTransform(785.425,210.7751);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#FFFFFF").s().p("AlGJgQhEgfgZguIAChoIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGChIAPAhQAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQhoAehJAAQhLAAgqggg");
	this.shape_300.setTransform(785.425,210.7751);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjTA8hTg+QhEgfgZguQABguABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQANAjAJAWQAvBrAXA2QAJAUAGANg");
	this.shape_301.setTransform(785.425,210.7751);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjTA8hTg+QhEgfgZgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQANAjAJAWQAvBrAXA2QAJAUAGANg");
	this.shape_302.setTransform(785.425,210.7751);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#FFFFFF").s().p("AlGJgQhEgfgZgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGChIAPAhQAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQhoAehJAAQhLAAgqggg");
	this.shape_303.setTransform(785.425,210.7751);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjUA8hSg+QhEgfgZgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQANAjAJAWQAvBrAXA2QAJAUAGANg");
	this.shape_304.setTransform(785.425,210.7751);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjUA8hSg+QhFgfgYgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQANAjAJAWQAvBrAXA2QAJAUAGANg");
	this.shape_305.setTransform(785.425,210.7751);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#FFFFFF").s().p("AlGJgQhFgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGChIAPAhQAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQhoAehJAAQhLAAgqggg");
	this.shape_306.setTransform(785.425,210.7751);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#FFFFFF").s().p("AlGJgQhFgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGChIAPAhQAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQhoAdhIAAQhMAAgqgfg");
	this.shape_307.setTransform(785.425,210.7691);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQjUA8hTg+QhEgfgYgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5QAvBrAXA2QAJAUAGANg");
	this.shape_308.setTransform(785.425,210.7691);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGChIAPAhQAxBhAuBVQgWgdgfgJQgzgPhjA1QhtAtjXBGQhoAdhJAAQhLAAgrgfg");
	this.shape_309.setTransform(785.425,210.7691);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBiAuBUQgWgdgfgJQgzgPhjA1QhtAtjXBHQjUA6hTg9QhEgfgYgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5QAvBrAXA2QAJAUAGANg");
	this.shape_310.setTransform(785.425,210.7632);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGChIAPAhQAxBiAuBUQgWgdgfgJQgzgPhjA1QhtAtjXBHQhnAchJAAQhMAAgrgfg");
	this.shape_311.setTransform(785.425,210.7632);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBiAuBUQgWgdgfgJQgzgPhjA1QhtAtjXBHQjUA6hTg9QhEgfgYgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVQAOAjAIAWQAvBrAXA3QAJATAGANg");
	this.shape_312.setTransform(785.425,210.7632);

	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGCiIAPAgQAxBiAuBUQgWgdgfgJQgzgPhjA1QhtAtjXBHQhnAchJAAQhMAAgrgfg");
	this.shape_313.setTransform(785.425,210.7632);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBiAuBUQgWgdgfgJQgzgOhjA0QhtAtjXBHQjUA6hTg9QhEgfgYgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGCiQAJATAGANg");
	this.shape_314.setTransform(785.425,210.7632);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA5IBGCiIAPAgQAxBiAuBUQgWgdgfgJQgzgOhjA0QhtAtjXBHQhnAchJAAQhMAAgrgfg");
	this.shape_315.setTransform(785.425,210.7632);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBiAuBUQgWgdgfgJQgzgOhjA0QhtAtjXBHQjUA6hTg9QhEgfgYgvQABgtABg6IAFkJIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA6QAvBqAXA3QAJATAGANg");
	this.shape_316.setTransform(785.425,210.7632);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA6IBGChIAPAgQAxBiAuBUQgWgdgfgJQgzgOhjA0QhtAtjXBHQhnAchJAAQhMAAgrgfg");
	this.shape_317.setTransform(785.425,210.7632);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBiAuBVQgWgdgfgKQgzgOhjA0QhtAtjXBHQjUA6hTg9QhEgfgYgvQABgtABg6QAChvADiaIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA6QAvBqAXA3QAJATAGANg");
	this.shape_318.setTransform(785.425,210.7507);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA6IBGChIAPAgQAxBiAuBVQgWgdgfgKQgzgOhjA0QhtAtjXBHQhoAchIAAQhMAAgrgfg");
	this.shape_319.setTransform(785.425,210.7507);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBiAuBVQgWgdgfgKQgzgOhjA0QhtAtjYBHQjTA6hTg9QhEgfgYgvIAChnQAChvADiaIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA6QAvBqAXA3QAJATAGANg");
	this.shape_320.setTransform(785.425,210.7507);

	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBpEVIAWA6IBGChIAPAgQAxBiAuBVQgWgdgfgKQgzgOhjA0QhtAtjYBHQhnAchIAAQhMAAgrgfg");
	this.shape_321.setTransform(785.425,210.7507);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBjAuBUQgWgdgegJQg0gPhjA0QhtAtjYBHQjTA6hTg9QhEgfgYgvIAChnQAChvADiaIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBqEVIAWA6QAuBqAYA3QAIATAGANg");
	this.shape_322.setTransform(785.4,210.7507);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#FFFFFF").s().p("AlGJgQhEgfgZgvIAChnIAFkJIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAZhnQAZhPgUhMQgGhBg+iAQANgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgdA+QguBdA7BeQAHAYAkBhIBqEVIAWA6IBGChIAOAgQAxBjAuBUQgWgdgfgJQgzgPhjA0QhtAtjYBHQhnAchIAAQhMAAgqgfg");
	this.shape_323.setTransform(785.4,210.7507);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f().s("#000000").ss(1,1,1).p("AGQE5QAxBjAuBUQgWgdgegJQg0gPhjA0QhuAtjXBHQjTA6hTg9QhEgfgYgvIAChoQAChuADiaIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBqEVIAWA6QAuBqAYA3QAIATAGANg");
	this.shape_324.setTransform(785.4,210.7507);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#FFFFFF").s().p("AlGJgQhFgfgYgvIAChoIAFkIIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAZhnQAZhPgUhMQgGhBg+iAQANgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgdA+QguBdA7BeQAHAYAkBhIBqEVIAWA6IBGChIAOAgQAxBjAuBUQgWgdgfgJQgzgPhkA0QhtAtjXBHQhnAchIAAQhMAAgqgfg");
	this.shape_325.setTransform(785.4,210.7507);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f().s("#000000").ss(1,1,1).p("AGQE6QAxBhAuBVQgWgdgegJQg0gPhjA0QhuAtjXBHQjTA6hTg9QhEgfgYgvIAChoQAChuADiaIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBqEVIAWA6QAuBqAYA3QAIAUAGANg");
	this.shape_326.setTransform(785.4,210.7507);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChoIAFkIIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAZhnQAZhPgUhMQgGhBg+iAQANgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgdA+QguBdA7BeQAHAYAkBhIBqEVIAWA6IBGChIAOAhQAxBhAuBVQgWgdgfgJQgzgPhkA0QhtAtjXBHQhnAchIAAQhMAAgrgfg");
	this.shape_327.setTransform(785.4,210.7507);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f().s("#000000").ss(1,1,1).p("AGQE6QAxBhAuBVQgWgdgfgJQgzgPhjA0QhuAtjXBHQjTA6hTg9QhEgfgYgvIAChoQAChuADiaIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBqEVIAWA6IBGChQAIAUAGANg");
	this.shape_328.setTransform(785.4,210.7507);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f().s("#000000").ss(1,1,1).p("AGQE6QAxBhAuBVQgWgdgfgJQgzgPhjA0QhuAtjXBHQjTA6hTg9QhEgfgYgvQAAguACg6QAChuADiaIgHgvIgdhlQgnhcgGgQQgBgCAAgBQADgQARgRQAZgYAYhnQAZhPgThMQgGhBg/iAQAOgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgeA+QgtBdA7BeQAHAYAkBhIBqEWIAWA5IBGChQAIAUAGANg");
	this.shape_329.setTransform(785.4,210.7507);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChoIAFkIIgHgvIgdhlIgthsIgBgDQADgQARgRQAZgYAZhnQAZhPgUhMQgGhBg+iAQANgUA0AEQA0AEEKgRQBPgKBhANQBiANAKAaQgTAHgdA+QguBdA7BeQAHAYAkBhIBqEWIAWA5IBGChIAOAhQAxBhAuBVQgWgdgfgJQgzgPhkA0QhtAtjXBHQhnAchIAAQhMAAgrgfg");
	this.shape_330.setTransform(785.4,210.7507);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f().s("#000000").ss(1,1,1).p("AGQE6QAxBiAuBVQgWgegfgJQgzgOhjA0QhuAtjXBGQjTA6hTg9QhEgfgYgvQAAgtACg6QAChvADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6QAuBqAYA3QAIATAGANg");
	this.shape_331.setTransform(785.4,210.7448);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAxCIA5COIAWA6IBGChIAOAgQAxBiAuBVQgWgegfgJQgzgOhkA0QhtAtjXBGQhmAchJAAQhMAAgrgfg");
	this.shape_332.setTransform(785.4,210.7448);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f().s("#000000").ss(1,1,1).p("AGQE6QAxBiAuBVQgWgdgfgKQgzgOhjA0QhuAtjXBGQjTA6hTg9QhEgfgYgvQAAgtACg6QAChvADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6QAuBqAYA3QAIATAGANg");
	this.shape_333.setTransform(785.4,210.7448);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAxCIA5COIAWA6IBGChIAOAgQAxBiAuBVQgWgdgfgKQgzgOhkA0QhtAtjXBGQhmAchJAAQhMAAgrgfg");
	this.shape_334.setTransform(785.4,210.7448);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f().s("#000000").ss(1,1,1).p("AGQE6QAxBiAuBVQgWgdgfgJQgzgPhjA0QhuAtjXBGQjTA6hTg9QhEgfgYgvQAAgtACg6QAChvADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6QAuBqAYA3QAIATAGANg");
	this.shape_335.setTransform(785.4,210.7448);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAxCIA5COIAWA6IBGChIAOAgQAxBiAuBVQgWgdgfgJQgzgPhkA0QhtAtjXBGQhmAchJAAQhMAAgrgfg");
	this.shape_336.setTransform(785.4,210.7448);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f().s("#000000").ss(1,1,1).p("AGQE6QAxBjAuBUQgWgdgfgJQgzgPhjA0QhuAtjXBGQjUA6hSg9QhEgfgYgvQAAgtACg6QAChvADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6QAuBqAYA3QAIATAGANg");
	this.shape_337.setTransform(785.4,210.7448);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAyCIA4COIAWA6IBGChIAOAgQAxBjAuBUQgWgdgfgJQgzgPhkA0QhtAtjXBGQhmAchJAAQhNAAgqgfg");
	this.shape_338.setTransform(785.4,210.7448);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAxBhAuBVQgWgdgfgJQgzgPhjA0QhuAtjXBGQjUA6hSg9QhEgfgYgvQAAgtACg6QAChvADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6QAuBqAYA3QAIAUAGANg");
	this.shape_339.setTransform(785.4,210.7448);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChnIAFkJIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAyCIA4COIAWA6IBGChIAOAhQAxBhAuBVQgWgdgfgJQgzgPhkA0QhsAtjYBGQhnAchIAAQhNAAgqgfg");
	this.shape_340.setTransform(785.4,210.7448);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAxBhAuBVQgWgdgfgJQgzgPhjA0QhuAtjXBGQjUA6hSg9QhEgfgYgvQAAguACg5QAChvADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6QAuBqAYA3QAIAUAGANg");
	this.shape_341.setTransform(785.4,210.7448);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAxBhAuBVQgWgdgfgJQgzgPhjA0QhuAtjXBGQjUA6hTg9QhDgfgYgvQAAguACg6QAChuADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6IBGChQAIAUAGANg");
	this.shape_342.setTransform(785.4,210.7448);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f("#FFFFFF").s().p("AlIJgQhDgfgYgvIAChoIAFkIIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAyCIA4COIAWA6IBGChIAOAhQAxBhAuBVQgWgdgfgJQgzgPhkA0QhsAtjYBGQhnAchIAAQhNAAgrgfg");
	this.shape_343.setTransform(785.4,210.7448);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAxBhAuBVQgWgegfgIQgzgPhjA0QhuAtjXBGQjUA6hTg9QhEgfgYgvIADhoQAChuADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6IBGChQAIAUAGANg");
	this.shape_344.setTransform(785.4,210.7448);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f("#FFFFFF").s().p("AlIJgQhEgfgYgvIADhoIAFkIIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAyCIA4COIAWA6IBGChIAOAhQAxBhAuBVQgWgegfgIQgzgPhkA0QhsAtjYBGQhnAchIAAQhNAAgrgfg");
	this.shape_345.setTransform(785.4,210.7448);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAwBhAvBVQgWgdgfgJQgzgPhjA0QhuAtjXBGQjUA6hTg9QhEgfgYgvIADhoQAChuADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5COIAWA6IBGChQAIAUAGANg");
	this.shape_346.setTransform(785.4,210.7448);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f("#FFFFFF").s().p("AlIJgQhEgfgYgvIADhoIAFkIIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAyCIA4COIAWA6IBGChIAOAhQAwBhAvBVQgWgdgfgJQgzgPhkA0QhsAtjYBGQhnAchIAAQhNAAgrgfg");
	this.shape_347.setTransform(785.4,210.7448);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAwBhAvBVQgWgdgfgJQgzgPhjA0QhuAtjXBGQjUA6hTg9QhEgfgYgvIADhoQAChuADiaIgHguIgdhmQgnhbgGgRQgBgCAAAAQADgRARgQQAZgZAYhnQAZhOgThMQgGhBg/iAQAOgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgeA+QgtBcA7BfQAHAYAkBgQAxCIA5CPQANAjAJAWIBGChQAIAUAGANg");
	this.shape_348.setTransform(785.4,210.7448);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f("#FFFFFF").s().p("AlIJgQhEgfgYgvIADhoIAFkIIgHguIgdhmIgthsIgBgCQADgRARgQQAZgZAZhnQAZhOgUhMQgGhBg+iAQANgUA0AEQA0ADEKgRQBPgKBhAOQBiAMAKAbQgTAHgdA+QguBcA7BfQAHAYAkBgQAyCIA4CPIAWA5IBGChIAOAhQAwBhAvBVQgWgdgfgJQgzgPhkA0QhsAtjYBGQhnAchIAAQhNAAgrgfg");
	this.shape_349.setTransform(785.4,210.7448);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAwBiAvBUQgWgdgfgJQgzgPhkA0QhtAtjXBGQjTA6hTg9QhEgfgYgvIAChoQADhuACiaIgGguIgehmQgmhbgGgRQgCgCAAAAQAEgRAQgQQAZgZAZhnQAZhOgThMQgHhBg+iAQANgUA1AEQAzADELgRQBOgKBhAOQBiAMALAbQgUAHgdA+QgtBcA6BfQAHAYAkBgQAyCIA4CPQANAjAJAWIBGChQAIAUAGANg");
	this.shape_350.setTransform(785.375,210.7448);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f("#FFFFFF").s().p("AlHJgQhEgfgYgvIAChoIAFkIIgGguIgehmIgshsIgCgCQAEgRAQgQQAZgZAZhnQAZhOgThMQgHhBg+iAQANgUA1AEQAzADELgRQBOgKBhAOQBiAMALAbQgUAHgdA+QgtBcA6BfQAHAYAkBgQAyCIA4CPIAWA5IBGChIAOAhQAwBiAvBUQgWgdgfgJQgzgPhkA0QhtAtjXBGQhmAchJAAQhNAAgqgfg");
	this.shape_351.setTransform(785.375,210.7448);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAwBiAvBUQgWgdgfgJQgzgPhkA0QhtAujXBFQjUA6hSg9QhEgggYguIAChoQADhuACiaIgGguIgehmQgmhbgGgRQgCgCAAAAQAEgRAQgQQAZgZAZhnQAZhOgThMQgHhBg+iAQANgUA1AEQAzADELgRQBOgKBhAOQBiAMALAbQgUAHgdA+QgtBcA6BfQAHAYAkBgQAyCIA4CPQANAjAJAWIBGChQAIAUAGANg");
	this.shape_352.setTransform(785.375,210.7448);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f("#FFFFFF").s().p("AlHJgQhEgggYguIAChoIAFkIIgGguIgehmIgshsIgCgCQAEgRAQgQQAZgZAZhnQAZhOgThMQgHhBg+iAQANgUA1AEQAzADELgRQBOgKBhAOQBiAMALAbQgUAHgdA+QgtBcA6BfQAHAYAkBgQAyCIA4CPIAWA5IBGChIAOAhQAwBiAvBUQgWgdgfgJQgzgPhkA0QhtAujXBFQhnAchIAAQhNAAgqgfg");
	this.shape_353.setTransform(785.375,210.7448);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAwBiAvBUQgXgdgegJQgzgPhkA0QhtAujXBFQjUA6hSg9QhEgggYguIAChoQADhuACiaIgGguIgehmQgmhbgGgRQgCgCAAAAQAEgRAQgQQAZgZAZhnQAZhOgThMQgHhBg+iAQANgUA1AEQAzADELgRQBOgKBhAOQBiAMALAbQgUAHgdA+QgtBcA6BfQAHAYAkBgQAyCIA4CPIAWA5IBGChg");
	this.shape_354.setTransform(785.375,210.7448);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f("#FFFFFF").s().p("AlHJgQhEgggYguIAChoIAFkIIgGguIgehmIgshsIgCgCQAEgRAQgQQAZgZAZhnQAZhOgThMQgHhBg+iAQANgUA1AEQAzADELgRQBOgKBhAOQBiAMALAbQgUAHgdA+QgtBcA6BfQAHAYAkBgQAyCIA4CPIAWA5IBGChIAOAhQAwBiAvBUQgXgdgegJQgzgPhkA0QhtAujXBFQhnAchIAAQhNAAgqgfg");
	this.shape_355.setTransform(785.375,210.7448);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f().s("#000000").ss(1,1,1).p("AGQE7QAwBiAvBUQgXgdgegJQgzgPhkA0QhtAujXBFQjUA6hSg9QhEgggYguIAChoQADhuACiaIgGguIgehmQgmhbgGgRQgCgCAAAAQAEgRAQgQQAZgZAZhnQAZhOgThMQgHhBg+iAQANgUA1AEQAzADELgRQBOgKBhAOQBiAMALAbQgUAHgdA+QgtBcA6BfQAHAYAkBgQAyCIA4CPIAWA5IBGChQAIAUAGANg");
	this.shape_356.setTransform(785.375,210.7448);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f().s("#000000").ss(1,1,1).p("AGWFRQArBkAqBXQgUgegfgLQgzgRhgApQhrAljXBDQjUA6hTg9QhEgfgYgvIADhoQAChuADiaIgHguIgdhmIgthrQgBgCAAgBQAEgQAQgRQAZgYAYhnQAZhPgThLQgHhCg/h/QAOgUA0ADQA0AEEKgSQBPgKBhANQBiAMAKAbQgUAHgdA+QgsBdA6BeQAHAYAlBhQAyCIBGCgQAMAkAHAWIA+ClQAHAUAGANg");
	this.shape_357.setTransform(785.075,210.3353);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f("#FFFFFF").s().p("AlEJgQhEgfgYgvIADhoIAFkIIgHguIgdhmIgthrIgBgDQAEgQAQgRQAZgYAYhnQAZhPgThLQgHhCg/h/QAOgUA0ADQA0AEEKgSQBPgKBhANQBiAMAKAbQgUAHgdA+QgsBdA6BeQAHAYAlBhQAyCIBGCgIATA6IA+ClIANAhQArBkAqBXQgUgegfgLQgzgRhgApQhrAljXBDQhnAchIAAQhNAAgrgfg");
	this.shape_358.setTransform(785.075,210.3353);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f().s("#000000").ss(1,1,1).p("AGbFoQAmBmAlBZQgSgfgegMQgygUheAeQhoAcjXBBQjTA6hTg9QhEgfgYgvQABguABg6QADhuACiaIgGguIgdhmQgnhagGgQQgBgCAAgBQADgQARgRQAZgZAXhmQAYhPgShLQgHhChAh/QAOgUA0ADQA0AEEKgTQBPgKBhAMQBiAMAKAbQgUAHgdA+QgrBdA6BeQAHAYAlBhQAZBEAwBhQApBYAVA+QAJAlAHAXIA1Cng");
	this.shape_359.setTransform(784.675,209.9179);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f("#FFFFFF").s().p("Ak/JgQhEgfgYgvIAChoIAFkIIgGguIgdhmQgnhagGgQIgBgDQADgQARgRQAZgZAXhmQAYhPgShLQgHhChAh/QAOgUA0ADQA0AEEKgTQBPgKBhAMQBiAMAKAbQgUAHgdA+QgrBdA6BeQAHAYAlBhQAZBEAwBhQApBYAVA+IAQA8IA1CnIALAiQAmBmAlBZQgSgfgegMQgygUheAeQhoAcjXBBQhmAchJAAQhMAAgrgfg");
	this.shape_360.setTransform(784.675,209.9179);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f().s("#000000").ss(1,1,1).p("AGfGAQAhBoAhBbQgRgggegOQgwgXhaAUQhmATjVA/QjUA6hTg+QhEgfgYgvQABgtABg6QADhuADiaIgHgvIgdhlQgmhagHgQQgBgCAAgBQAEgQAQgRQAYgYAYhnQAYhOgThMQgHhBhAh/QANgUA0ADQA0ADEKgTQBPgLBhAMQBiAMALAaQgUAHgdA+QgrBeA7BdQAHAYAlBiQAaBEA3BrQAuBfAVBCIANA8IAsCqg");
	this.shape_361.setTransform(784.225,209.4945);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f("#FFFFFF").s().p("Ak6JgQhEgfgYgvIAChnIAGkIIgHgvIgdhlIgthqIgBgDQAEgQAQgRQAYgYAYhnQAYhOgThMQgHhBhAh/QANgUA0ADQA0ADEKgTQBPgLBhAMQBiAMALAaQgUAHgdA+QgrBeA7BdQAHAYAlBiQAaBEA3BrQAuBfAVBCIANA8IAsCqIAJAiQAhBoAhBbQgRgggegOQgwgXhaAUQhmATjVA/QhnAchJAAQhMAAgrggg");
	this.shape_362.setTransform(784.225,209.4945);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f().s("#000000").ss(1,1,1).p("AGkGYQAbBqAcBcQgQghgcgPQgwgZhVAIQhiAKjVA9QjUA6hTg+QhEgfgYguIADhoQAChuADiaIgHgvIgdhlQgmhZgGgRQgCgCAAAAQAEgRAQgQQAZgZAXhmQAYhOgUhMQgHhBhAh/QANgUA0ADQA0ADEKgUQBPgLBhALQBiAMALAaQgUAHgcA+QgsBeA8BdQAHAYAmBjQAZBDA/B2QA0BmAUBFQAFAlAFAYIAjCsQAEAVADAOg");
	this.shape_363.setTransform(783.65,209.0886);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f("#FFFFFF").s().p("Ak0JgQhDgfgZguIAChoIAGkIIgHgvIgdhlIgshqIgBgCQADgRAQgQQAZgZAXhmQAYhOgThMQgIhBhAh/QANgUA0ADQA0ADEKgUQBPgLBhALQBiAMALAaQgUAHgcA+QgsBeA8BdQAGAYAnBjQAZBDA/B2QA0BmAUBFIAJA9IAjCsIAHAjQAbBqAcBcQgPghgcgPQgwgZhVAIQhiAKjVA9QhnAchIAAQhNAAgrggg");
	this.shape_364.setTransform(783.65,209.0886);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f().s("#000000").ss(1,1,1).p("AGoGwQAWBrAWBeQgOgjgbgQQgugchRgDQheADjTA6QjUA6hTg+QhEgfgYguIAChoIAFkIIgGgvIgdhlQgmhZgHgQIgBgCQAEgRAQgRQAZgYAWhmQAYhOgUhMQgIhBhAh/QANgUA0ADQA0ACEKgUQBOgMBiAMQBiALALAaQgUAHgdA/QgqBeA7BcQAHAYAnBjQAZBEBHCAQA4BvATBIIAHA9QARBzAIA7QADAVADAOg");
	this.shape_365.setTransform(782.975,208.67);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f("#FFFFFF").s().p("AksJgQhEgfgYguIAChoIAFkIIgGgvIgdhlIgthpIgBgCQAEgRAQgRQAZgYAWhmQAYhOgUhMQgIhBhAh/QANgUA0ADQA0ACEKgUQBOgMBiAMQBiALALAaQgUAHgdA/QgqBeA7BcQAHAYAnBjQAZBEBHCAQA4BvATBIIAHA9IAZCuIAGAjQAWBrAWBeQgOgjgbgQQgugchRgDQheADjTA6QhnAchJAAQhNAAgqggg");
	this.shape_366.setTransform(782.975,208.67);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f().s("#000000").ss(1,1,1).p("AGsG/QAQBsARBfQgMgjgagSQgtgehLgOQhZgGjUA4QjSA6hTg9QhEgfgYgvQAAguACg6QAChuADiaIgGgvIgehlQglhYgHgQQgBgCAAgBQADgQARgRQAYgZAWhlQAYhPgUhLQgIhBhBh+QANgVA0ADQA0ACEKgWQBNgLBjALQBiALALAaQgUAHgcA/QgqBeA7BcQAHAYAnBkQAaBDBNCMQA9B3ASBLQACAlABAYIAQCvg");
	this.shape_367.setTransform(782.175,209.1811);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f("#FFFFFF").s().p("AGnJVQgtgehLgOQhZgGjUA4QjSA6hTg9QhEgfgYgvIAChoIAFkIIgGgvIgehlIgshoIgBgDQADgQARgRQAYgZAWhlQAYhPgUhLQgIhBhBh+QANgVA0ADQA0ACEKgWQBNgLBjALQBiALALAaQgUAHgcA/QgqBeA7BcQAHAYAnBkQAaBDBNCMQA9B3ASBLIADA9IAQCvIAEAkQAQBsARBfQgMgjgagSg");
	this.shape_368.setTransform(782.175,209.1811);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f().s("#000000").ss(1,1,1).p("AGvHKQAKBtAMBfQgKgjgZgUQgrgghFgYQhVgOjSA1QjSA6hTg9QhEgfgYgvQAAgtACg6QAChvADiaIgGguIgehkQglhZgHgQQgBgCAAgBQADgQARgRQAZgZAVhkQAXhQgUhKQgIhChBh+QANgUA0ACQA0ADEJgXQBOgMBiALQBjAKALAbQgUAHgcA+QgqBeA8BdQAHAYAnBkQAaBDBTCYQBBB/ARBOQAAAmAAAYIAHCvQAAAWABAOg");
	this.shape_369.setTransform(781.325,210.012);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#FFFFFF").s().p("AGiJfQgrgghFgYQhVgOjSA1QjSA6hTg9QhEgfgYgvIAChnIAFkJIgGguIgehkIgshpIgBgDQADgQARgRQAZgZAVhkQAXhQgUhKQgIhChBh+QANgUA0ACQA0ADEJgXQBOgMBiALQBjAKALAbQgUAHgcA+QgqBeA8BdQAHAYAnBkQAaBDBTCYQBBB/ARBOIAAA+IAHCvIABAkQAKBtAMBfQgKgjgZgUg");
	this.shape_370.setTransform(781.325,210.012);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.f().s("#000000").ss(1,1,1).p("AGyHVQAEBtAHBgQgIgkgYgUQgpgjg+giQhQgWjRAzQjTA6hTg9QhEgfgYgvIAChnQADhvADiaIgHguIgdhkQglhYgHgRQgBgCAAAAQADgRAQgQQAZgaAVhjQAYhQgVhKQgIhChCh+QANgUA0ACQA0ACEJgXQBOgMBiAKQBjAKALAbQgUAHgbA+QgrBfA9BcIAvB8QAaBEBYCjQBFCIAQBRIgEA+QgCB0gBA7QAAAWAAAOg");
	this.shape_371.setTransform(780.4,210.805);

	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#FFFFFF").s().p("AGcJqQgogjg+giQhQgWjQAzQjUA6hTg9QhDgfgYgvIABhnIAGkJIgGguIgehkIgrhpIgCgCQADgRARgQQAYgaAWhjQAXhQgVhKQgIhChCh+QANgUA0ACQA0ACEJgXQBOgMBiAKQBjAKALAbQgUAHgcA+QgqBfA9BcIAvB8QAaBEBYCjQBFCIAQBRIgEA+IgCCvIgBAkQAEBtAHBgQgIgkgZgUg");
	this.shape_372.setTransform(780.4,210.805);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f().s("#000000").ss(1,1,1).p("AGqHgQgDBtADBhQgHgkgXgWQgnglg2gsQhLgdjPAxQjTA6hTg9QhEgfgYguIADhoIAFkJQgHguAAAAIgdhkQgmhYgGgQQgBgCAAgBQADgQAQgRQAYgZAWhjQAWhQgUhKQgJhChCh9QANgVA0ACQA0ACEJgYQBOgNBjAKQBiAKALAbQgTAHgcA/QgqBeA9BcIAwB8QAaBEBdCvQBICSAOBTQgEAmgDAXQgIB0gEA8QgCAVAAAOg");
	this.shape_373.setTransform(780.5,211.5028);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#FFFFFF").s().p("AGMJ0Qgnglg3gsQhKgdjPAxQjSA6hUg9QhEgfgYguIAChoIAGkJIgHguIgdhkIgshoIgBgDQADgQARgRQAYgZAVhjQAWhQgUhKQgJhChCh9QANgVA0ACQA0ACEJgYQBOgNBiAKQBjAKALAbQgUAHgbA/QgqBeA9BcIAvB8QAbBEBdCvQBICSAOBTIgHA9IgNCwIgBAjQgCBtACBhQgHgkgXgWg");
	this.shape_374.setTransform(780.5,211.5028);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f().s("#000000").ss(1,1,1).p("AGeHrQgHBtgDBhQgFglgVgXQglgngwg1QhEgkjNAvQjTA7hUg9QhDgfgZgvQABgtABg6QADhvADiaIgHguIgdhlQglhXgGgQQgCgCAAAAQADgRAQgRQAZgZAVhjQAWhPgVhLQgIhBhDh+QAMgUA0ACQA1ABEJgZQBOgNBiAKQBjAKALAaQgUAHgbA/QgpBfA9BcIAwB8QAaBEBhC7QBLCbAMBWIgKA9QgOBzgHA7QgDAVgCAOg");
	this.shape_375.setTransform(780.75,212.1576);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#FFFFFF").s().p("AF5J9IhUhcQhEgkjOAvQjSA7hTg9QhEgfgZgvIADhnIAFkJIgGguIgehlIgshnIgBgCQADgRAQgRQAZgZAVhjQAWhPgVhLQgJhBhCh+QANgUAzACQA1ABEJgZQBOgNBiAKQBiAKAMAaQgUAHgcA/QgpBfA+BcIAwB8QAaBEBhC7QBKCbANBWIgKA9IgVCuIgFAjQgIBtgDBhQgEglgWgXg");
	this.shape_376.setTransform(780.75,212.1576);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f().s("#000000").ss(1,1,1).p("AGTH2QgNBsgIBhQgDglgUgYQgjgpgog9Qg+grjMAuQjTA6hTg9QhEgfgYguQABguABg6QAChuAEibIgHguIgdhkQglhWgHgRQgBgCAAAAQADgRARgRQAYgYAUhjQAWhQgVhLQgJhBhDh9QANgUA0ABQA0ACEJgaQBOgNBiAJQBjAJALAbQgUAHgbA/QgoBeA9BcQAHAYApBlQAbBEBkDHQBNCkALBYQgIAlgGAXQgUBzgKA6g");
	this.shape_377.setTransform(780.925,212.7244);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f("#FFFFFF").s().p("AFnKGQgjgpgog9Qg+grjMAuQjTA6hTg9QhEgfgYguIAChoIAGkJIgHguIgdhkIgshnIgBgCQADgRARgRQAYgYAUhjQAWhQgVhLQgJhBhDh9QANgUA0ABQA0ACEJgaQBOgNBiAJQBjAJALAbQgUAHgbA/QgoBeA9BcQAHAYApBlQAbBEBkDHQBNCkALBYIgOA8IgeCtIgGAjQgNBsgIBhQgDglgUgYg");
	this.shape_378.setTransform(780.925,212.7244);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f().s("#000000").ss(1,1,1).p("AGIIBQgTBsgNBfQAAgkgUgaQghgqgfhFQg4gxjKAsQjTA7hTg9QhEgfgYgvQAAgtACg6QAChvADiaIgGguQgehlABAAQglhVgHgRQgBgCAAAAQADgRAQgRQAYgYAVhjQAWhQgWhKQgJhBhEh9QANgVA0ACQA0ABEJgbQBOgNBiAJQBjAJALAaQgTAHgbA/QgpBgA+BbQAHAYAqBlQAaBEBnDTQBPCsAJBbIgRA7QgZBygOA6g");
	this.shape_379.setTransform(781.025,213.1909);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f("#FFFFFF").s().p("AFUKOQghgqgfhFQg4gxjKAsQjTA7hTg9QhEgfgYgvIAChnIAFkJIgGguIgdhlIgshmIgBgCQADgRAQgRQAYgYAVhjQAWhQgWhKQgJhBhEh9QANgVA0ACQA0ABEJgbQBOgNBiAJQBjAJALAaQgTAHgbA/QgpBgA+BbQAHAYAqBlQAaBEBnDTQBPCsAJBbIgRA7IgnCsIgHAiQgTBsgNBfQAAgkgUgag");
	this.shape_380.setTransform(781.025,213.1909);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_294},{t:this.shape_293}]}).to({state:[{t:this.shape_296},{t:this.shape_295}]},1).to({state:[{t:this.shape_298},{t:this.shape_297}]},1).to({state:[{t:this.shape_300},{t:this.shape_299}]},1).to({state:[{t:this.shape_300},{t:this.shape_299}]},1).to({state:[{t:this.shape_300},{t:this.shape_301}]},1).to({state:[{t:this.shape_303},{t:this.shape_302}]},1).to({state:[{t:this.shape_303},{t:this.shape_304}]},1).to({state:[{t:this.shape_306},{t:this.shape_305,p:{y:210.7751}}]},1).to({state:[{t:this.shape_307},{t:this.shape_305,p:{y:210.7691}}]},1).to({state:[{t:this.shape_309},{t:this.shape_308}]},1).to({state:[{t:this.shape_311},{t:this.shape_310}]},1).to({state:[{t:this.shape_313},{t:this.shape_312}]},1).to({state:[{t:this.shape_315},{t:this.shape_314}]},1).to({state:[{t:this.shape_315},{t:this.shape_314}]},1).to({state:[{t:this.shape_317,p:{y:210.7632}},{t:this.shape_316,p:{y:210.7632}}]},1).to({state:[{t:this.shape_317,p:{y:210.7632}},{t:this.shape_316,p:{y:210.7632}}]},1).to({state:[{t:this.shape_317,p:{y:210.7507}},{t:this.shape_316,p:{y:210.7507}}]},1).to({state:[{t:this.shape_317,p:{y:210.7507}},{t:this.shape_316,p:{y:210.7507}}]},1).to({state:[{t:this.shape_317,p:{y:210.7507}},{t:this.shape_316,p:{y:210.7507}}]},1).to({state:[{t:this.shape_319},{t:this.shape_318}]},1).to({state:[{t:this.shape_321},{t:this.shape_320}]},1).to({state:[{t:this.shape_323},{t:this.shape_322}]},1).to({state:[{t:this.shape_325},{t:this.shape_324}]},1).to({state:[{t:this.shape_327},{t:this.shape_326}]},1).to({state:[{t:this.shape_327},{t:this.shape_326}]},1).to({state:[{t:this.shape_327},{t:this.shape_328}]},1).to({state:[{t:this.shape_330},{t:this.shape_329}]},1).to({state:[{t:this.shape_330},{t:this.shape_329}]},1).to({state:[{t:this.shape_332},{t:this.shape_331}]},1).to({state:[{t:this.shape_334},{t:this.shape_333}]},1).to({state:[{t:this.shape_334},{t:this.shape_333}]},1).to({state:[{t:this.shape_336},{t:this.shape_335}]},1).to({state:[{t:this.shape_338},{t:this.shape_337}]},1).to({state:[{t:this.shape_338},{t:this.shape_337}]},1).to({state:[{t:this.shape_340},{t:this.shape_339}]},1).to({state:[{t:this.shape_340},{t:this.shape_339}]},1).to({state:[{t:this.shape_340},{t:this.shape_341}]},1).to({state:[{t:this.shape_343},{t:this.shape_342}]},1).to({state:[{t:this.shape_345},{t:this.shape_344}]},1).to({state:[{t:this.shape_347},{t:this.shape_346}]},1).to({state:[{t:this.shape_347},{t:this.shape_346}]},1).to({state:[{t:this.shape_349},{t:this.shape_348}]},1).to({state:[{t:this.shape_351},{t:this.shape_350}]},1).to({state:[{t:this.shape_351},{t:this.shape_350}]},1).to({state:[{t:this.shape_353},{t:this.shape_352}]},1).to({state:[{t:this.shape_355},{t:this.shape_354}]},1).to({state:[{t:this.shape_355},{t:this.shape_356}]},1).to({state:[{t:this.shape_358},{t:this.shape_357}]},1).to({state:[{t:this.shape_360},{t:this.shape_359}]},1).to({state:[{t:this.shape_362},{t:this.shape_361}]},1).to({state:[{t:this.shape_364},{t:this.shape_363}]},1).to({state:[{t:this.shape_366},{t:this.shape_365}]},1).to({state:[{t:this.shape_368},{t:this.shape_367}]},1).to({state:[{t:this.shape_370},{t:this.shape_369}]},1).to({state:[{t:this.shape_372},{t:this.shape_371}]},1).to({state:[{t:this.shape_374},{t:this.shape_373}]},1).to({state:[{t:this.shape_376},{t:this.shape_375}]},1).to({state:[{t:this.shape_378},{t:this.shape_377}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).to({state:[{t:this.shape_380},{t:this.shape_379}]},1).wait(1));

	// Каркас_штаны
	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am3srQBagBA8AAQApAABdgLQBUgKBOgOIAQgDIAHgCQCHgeBBgUQAOAIAMAJQBmBOgSCcQAABJAJBWIAOCAIAHBJIAJBLQAQBqAOBYIABAdQAAAVADAdQAAAAAAABQAMB0APCPIgCA3IgCAiQgICMgIBvQAAA8gKBuIi0AKQgyjSAAi0IAAgNIgBgfQgCiSgRgxQgUgsgZg+IgFgNQgUgzgVg8QgYhHgPhEIgFgXQgRhQgXhdIgbhoIgJgfQgKgqgIgcQgDAtgEA6QgBABAAAAIgHBmIgFBBQgEArgCBKIgBCYIABCDIABAZQACAtADAcQAHBFgECfIAAAbIgDCvQAAA8AIBhQAEBQgMAXQgUAKi0gJQgrjEgijRIgEgYQgRhugKhoIgFhKIgBgoQgBgwAFgjQAGgmABgqIAAggIgDhdQgGhpgOhiIgLhQQgLhTgCgmIAAgEQAAhRAAivg");
	this.shape_381.setTransform(791.775,335.3064);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f("#000000").s().p("AkhOCQgrjEgijRIgEgYQgRhugKhoIgFhKIgBgoQgBgwAFgjQAGgmABgqIAAggIgDhdQgGhpgOhiIgLhQQgLhTgCgmIAAgEIAAkAICWgBQApAABdgLQBUgKBOgOIAQgDIAHgCQCHgeBBgUQAOAIAMAJQBmBOgSCcQAABJAJBWIAOCAIAHBJIAJBLIAeDCIABAdQAAAVADAdIAAABIAbEDIgCA3IgCAiQgICMgIBvQAAA8gKBuIi0AKQgyjSAAi0IAAgNIgBgfQgCiSgRgxQgUgsgZg+IgFgNQgUgzgVg8QgYhHgPhEIgFgXQgRhQgXhdIgbhoIgJgfIgShGIgHBnIgBABIgHBmIgFBBQgEArgCBKIgBCYIABCDIABAZQACAtADAcQAHBFgECfIAAAbIgDCvQAAA8AIBhQAEBQgMAXQgKAGg0AAQgyAAhYgFg");
	this.shape_382.setTransform(791.775,335.3064);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am3ssICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgRCcQgBBJAJBWIAOCBIAHBIQADAlAGAmQAPBrAOBXIACAeQAAAUADAdQAAABAAABQALBzAQCQIgCA2IgCAjQgICLgIBwQAAA8gKBuIi0AKQgyjTAAi0IgBgNIAAgfQgCiSgRgyQgVgsgYg9IgFgNQgUg0gWg8QgYhHgOhDIgFgYIgoisIgbhoIgJgfQgKgqgIgcIgIBnQAAABAAAAIgHBmIgFBBQgFArgBBKQgCBHAABRIACCEIABAYQABAtAEAdQAHBFgECeIAAAcIgDCvQAAA8AHBgQAEBRgLAXQgUAKi0gLQgsjDghjSIgEgXQgRhugKhoIgGhKIgBgpQAAgwAFgjQAFgmABgqIABgfIgDhdQgHhpgNhiIgLhQQgMhTgBgmIAAgEQAAhRAAiwg");
	this.shape_383.setTransform(791.75,335.3439);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f("#000000").s().p("AkhOBQgsjDghjSIgDgXQgRhugLhoIgGhKIgBgpQAAgwAFgjQAFgmABgqIABgfIgDhdQgHhpgNhiIgKhQQgMhTgCgmIAAgEIAAkBICXAAQApAABdgLQBTgKBPgOIAPgDIAHgCQCHgeBCgTQANAHAMAJQBmBOgRCcQgBBJAKBWIAMCBIAIBIQADAlAGAmQAPBrAOBXIACAeQAAAUADAdIAAACIAbEDIgCA2IgCAjQgICLgIBwQAAA8gKBuIi0AKQgyjTAAi0IAAgNIgBgfQgDiSgQgyQgUgsgYg9IgGgNQgUg0gVg8QgYhHgPhDIgEgYIgpisIgbhoIgJgfIgShGIgIBnIAAABIgHBmIgFBBQgEArgCBKQgCBHAABRIACCEIABAYQABAtAEAdQAHBFgECeIAAAcIgDCvQAAA8AIBgQADBRgLAXQgKAEgwAAQgyAAhcgFg");
	this.shape_384.setTransform(791.75,335.3439);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am3ssICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIAOCBIAHBIIAJBLQAQBrANBXIACAeQAAAUADAdQAAABAAABQALBzAQCQIgCA2IgCAjQgICLgJBwQAAA8gKBuIi0AKQgyjTAAi0IAAgNIAAgfQgCiSgRgyQgVgsgYg9IgFgNQgUg0gWg8QgYhHgOhDIgFgYQgRhPgXhdIgbhoIgJgfQgKgqgIgcIgIBnQAAABAAAAIgHBmIgFBBQgFArgBBKQgCBHAABRIACCEIABAYQABAtAEAdQAHBFgECeIAAAcIgDCvQAAA8AHBgQAEBRgLAXQgUAKi0gLQgsjDghjSIgEgYQgRhsgKhpIgGhKIgBgpQAAgwAFgjQAFgmABgqIABgfQAAgugDgvQgHhpgNhiIgLhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_385.setTransform(791.75,335.3439);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f("#000000").s().p("AkhOBQgsjDghjSIgEgYQgQhsgLhpIgGhKIgBgpQAAgwAFgjQAFgmABgqIABgfQAAgugDgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEIAAkBICXAAQApAABdgLQBTgKBPgOIAPgDIAHgCQCHgeBCgTQANAHAMAJQBmBOgSCcQAABJAKBWIAMCBIAIBIIAJBLIAdDCIACAeQAAAUADAdIAAACIAbEDIgCA2IgDAjQgHCLgIBwQAAA8gLBuIi0AKQgxjTAAi0IgBgNIAAgfQgDiSgQgyQgUgsgZg9IgFgNQgUg0gVg8QgYhHgPhDIgFgYQgRhPgXhdIgbhoIgJgfIgShGIgIBnIAAABIgHBmIgFBBQgEArgCBKQgCBHAABRIACCEIABAYQABAtAEAdQAHBFgECeIAAAcIgDCvQAAA8AIBgQADBRgLAXQgKAEgwAAQgyAAhcgFg");
	this.shape_386.setTransform(791.75,335.3439);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAKBWIANCBIAHBIIAJBLQAQBrAOBXIABAeQAAAUADAdQAAABAAABQALBzAQCQIgCA2IgCAjQgICLgJBwQAAA8gKBuIi0AKQgxjTAAi0IgBgNIAAgfQgDiSgQgyQgVgsgYg9IgFgNQgUg0gVg8QgYhHgPhDIgFgYQgRhPgXhdIgbhoIgIgfQgLgqgHgcIgIBnQgBABABAAIgIBmIgFBBQgEArgCBKQgCBHABBRIABCEIABAZQACAsADAdQAHBFgDCeIgBAcIgDCvQAAA8AIBgQADBRgLAXQgUAKi0gLQgrjDgijSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIAAgfQAAgugDgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEQAAhSABivg");
	this.shape_387.setTransform(791.725,335.3439);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f("#000000").s().p("AkhOBQgrjDgijSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIAAgfQAAgugDgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEIABkBICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAKBWIANCBIAHBIIAJBLIAeDCIABAeQAAAUADAdIAAACQALBzAQCQIgCA2IgCAjQgICLgJBwQAAA8gKBuIi0AKQgxjTAAi0IgBgNIAAgfQgDiSgQgyQgVgsgYg9IgFgNQgUg0gVg8QgYhHgPhDIgFgYQgRhPgXhdIgbhoIgIgfIgShGIgIBnIAAABIgIBmIgFBBQgEArgCBKQgCBHABBRIABCEIABAZQACAsADAdQAHBFgDCeIgBAcIgDCvQAAA8AIBgQADBRgLAXQgKAEgwAAQgyAAhcgFg");
	this.shape_388.setTransform(791.725,335.3439);

	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAKBWIANCBIAHBIIAJBLQAQBrANBXIACAeQAAAUADAdQgBABABABQALBzAQCQIgCA2IgDAjQgICLgIBwQAAA8gKBuIi0AKQgyjTAAi0IAAgNIAAgfQgDiSgQgyQgVgsgYg9IgFgNQgUg0gWg8QgXhHgPhDIgFgYQgRhPgXhdIgbhoIgIgfQgLgqgHgcIgIBnQgBABABAAIgIBmIgFBBQgEArgCBKQgCBHABBRIABCEIABAZQACAsADAdQAHBFgECeIAAAcIgDCvQAAA8AHBgQAEBRgLAXQgUAKi0gLQgsjDghjSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIAAgfQAAgugDgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEQAAhSABivg");
	this.shape_389.setTransform(791.725,335.3439);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f("#000000").s().p("AkhOBQgsjDghjSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIAAgfQAAgugDgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEIABkBICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAKBWIANCBIAHBIIAJBLIAdDCIACAeQAAAUADAdIAAACIAbEDIgCA2IgDAjQgICLgIBwQAAA8gKBuIi0AKQgyjTAAi0IAAgNIAAgfQgDiSgQgyQgVgsgYg9IgFgNQgUg0gWg8QgXhHgPhDIgFgYQgRhPgXhdIgbhoIgIgfIgShGIgIBnIAAABIgIBmIgFBBQgEArgCBKQgCBHABBRIABCEIABAZQACAsADAdQAHBFgECeIAAAcIgDCvQAAA8AHBgQAEBRgLAXQgKAEgwAAQgyAAhcgFg");
	this.shape_390.setTransform(791.725,335.3439);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBlBOgRCcQAABJAJBWIANCBIAIBIIAJBLQAQBrAMBXIACAeQAAAUADAdQAAABAAABQAMBzAPCQIgCA2IgCAjQgICLgJBwQAAA8gKBuIi0AKQgyjTABi0IgBgNIgBgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gWg8QgYhHgOhDIgFgYQgRhPgXhdIgbhoIgIgfQgLgqgHgcIgIBnQgBABABAAIgIBmIgFBBQgEArgCBKQgCBHABBRIABCEIABAZQACAsADAdQAHBFgECeIAAAcIgDCvQAAA8AHBgQAEBRgLAXQgUAKi0gLQgsjDghjSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIAAgfQAAgugDgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEQAAhSABivg");
	this.shape_391.setTransform(791.7,335.3439);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#000000").s().p("AkhOBQgsjDghjSIgEgYQgQhsgLhpIgFhKIgBgpQAAgwAEgjQAGgmABgqIABgfQAAgugEgvQgGhpgOhiIgKhQQgMhTgBgmIAAgEIAAkBICWAAQAqAABcgLQBUgKBOgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBmBOgTCcQAABJAKBWIANCBIAIBIIAJBLIAdDCIABAeQAAAUADAdIAAACIAaEDIgCA2IgBAjQgJCLgIBwQAAA8gKBuIi0AKQgyjTAAi0IAAgNIgBgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gWg8QgYhHgNhDIgGgYQgRhPgWhdIgbhoIgJgfIgShGIgIBnIAAABIgIBmIgFBBQgEArgBBKQgCBHAABRIACCEIABAZQABAsADAdQAIBFgECeIgBAcIgDCvQAAA8AHBgQAFBRgMAXQgKAEgwAAQgyAAhcgFg");
	this.shape_392.setTransform(791.7,335.3439);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBlBOgRCcQAABJAJBWIANCBIAIBIIAJBLQAPBrANBXIACAeQAAAUADAdQAAABAAABQAKBzARCQIgCA2IgDAjQgICLgJBwQAAA8gKBuIi0AKQgyjTABi0IgBgNIAAgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gWg8QgYhHgOhDIgFgYQgRhPgXhdIgbhoIgIgfQgLgqgHgcIgIBnQgBABABAAIgIBmIgFBBQgEArgCBKQgCBHABBRIABCEIABAZIAFBJQAHBFgECeIAAAcIgDCvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgrjDghjSIgEgYQgRhsgKhpQgEgngBgjIgBgpQgBgwAFgjQAGgmABgqIAAgfQAAgugDgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEQAAhSABivg");
	this.shape_393.setTransform(791.7,335.3439);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#000000").s().p("AkiOBQgqjDgijSIgEgYQgRhsgKhpQgEgngBgjIgBgpQAAgwAEgjQAGgmABgqIABgfQAAgugEgvQgGhpgOhiIgKhQQgMhTgBgmIAAgEIAAkBICWAAQAqAABcgLQBUgKBOgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBmBOgTCcQAABJAKBWIANCBIAIBIIAJBLQAPBrAOBXIABAeQAAAUACAdIABACQALBzAPCQIgCA2IgCAjQgICLgIBwQAAA8gKBuIi0AKQgyjTAAi0IgBgNIAAgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gWg8QgYhHgOhDIgFgYQgRhPgWhdIgbhoIgJgfIgShGIgIBnIAAABIgIBmIgFBBQgEArgBBKQgCBHAABRIACCEIABAZIAEBJQAHBFgDCeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgJAEgwAAQgyAAhdgFg");
	this.shape_394.setTransform(791.7,335.3439);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIANCBIAIBIIAJBLQAPBrAOBXIABAeQAAAUADAdQgBABABABQALBzAPCQIgCA2IgCAjQgJCLgHBwQgBA8gKBuIi0AKQgxjTAAi0IAAgNIgBgfQgCiSgQgyQgVgsgYg9IgFgNQgUg0gVg8QgYhHgPhDIgEgYQgRhPgXhdIgbhoIgJgfQgKgqgIgcIgIBnQAAABAAAAIgHBmIgFBBQgFArgBBKQgCBHAABRIABCEIABAZQACAsADAdQAHBFgDCeIgBAcIgDCvQAAA8AHBgQAEBRgLAXQgUAKi0gLQgsjDghjSIgEgYQgQhsgLhpIgFhKIgBgpQgBgwAGgjQAFgmABgqIABgfIgDhdQgHhpgNhiIgLhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_395.setTransform(791.675,335.3439);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#000000").s().p("AkhOBQgsjDghjSIgEgYQgQhsgLhpIgFhKIgBgpQgBgwAGgjQAFgmABgqIABgfIgDhdQgHhpgNhiIgLhQQgMhTgBgmIAAgEIAAkBICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIANCBIAIBIIAJBLQAPBrAOBXIABAeQAAAUADAdIAAACIAaEDIgCA2IgCAjIgQD7QgBA8gKBuIi0AKQgxjTAAi0IAAgNIgBgfQgCiSgQgyQgVgsgYg9IgFgNQgUg0gVg8QgYhHgPhDIgEgYQgRhPgXhdIgbhoIgJgfIgShGIgIBnIAAABIgHBmIgFBBQgFArgBBKQgCBHAABRIABCEIABAZQACAsADAdQAHBFgDCeIgBAcIgDCvQAAA8AHBgQAEBRgLAXQgKAEgwAAQgyAAhcgFg");
	this.shape_396.setTransform(791.675,335.3439);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIANCBIAIBIQACAlAHAmQAPBrANBXIACAeQAAAUADAdQgBABABABQALB0APCPIgCA2IgCAjQgICLgJBwQAAA8gKBuIi0AKQgyjTABi0IgBgNIAAgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gWg8QgXhHgPhDIgFgYIgnisIgbhoIgJgfQgKgqgIgcIgIBnQAAABAAAAIgHBmIgFBBQgFArgBBKQgCBHAABRIABCEIABAZQACAsADAdQAHBFgDCeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgrjDghjSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIABgfIgDhdQgHhpgNhiIgLhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_397.setTransform(791.675,335.3439);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#000000").s().p("AkiOBQgrjDghjSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIABgfIgDhdQgHhpgNhiIgLhQQgMhTgBgmIAAgEIAAkBICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIANCBIAIBIQACAlAHAmIAcDCIACAeQAAAUADAdIAAACIAaEDIgCA2IgCAjQgICLgJBwQAAA8gKBuIi0AKQgyjTABi0IgBgNIAAgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gWg8QgXhHgPhDIgFgYIgnisIgbhoIgJgfIgShGIgIBnIAAABIgHBmIgFBBQgFArgBBKQgCBHAABRIABCEIABAZQACAsADAdQAHBFgDCeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgKAEgvAAQgzAAhcgFg");
	this.shape_398.setTransform(791.675,335.3439);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCIgeBBgTQANAHAMAJQBmBOgSCcQAABJAKBWIANCBIAHBIIAIBLIAeDDIABAdQAAAVADAdQAAAAAAABQALB0APCPIgCA2IgCAjQgJCMgIBvQAAA8gKBuIi0AKQgyjTAAi0IAAgNIAAgfQgCiSgQgyQgVgsgYg9IgFgNQgUg0gWg8QgYhHgOhDIgFgYIgnisIgbhoIgJgfQgKgqgIgcIgIBnQAAABAAAAIgHBmIgFBBQgFArgBBLQgCBGAABRIABCEIABAZQACAsADAdQAHBFgECeIAAAcIgDCvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgrjDghjSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIABgfIgDhdQgHhpgNhiIgLhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_399.setTransform(791.65,335.3439);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#000000").s().p("AkhOBQgsjDghjSIgDgYQgShsgJhpIgGhKIgBgpQgBgwAFgjQAGgmABgqIABgfIgDhdQgGhpgOhiIgKhQQgMhTgCgmIAAgEIAAkBICXAAQApAABdgLQBTgKBPgOIAPgDIAHgCQCHgeBCgTQANAHAMAJQBmBOgSCcQAABJAKBWIAMCBIAHBIIAJBLIAdDDIACAdQAAAVADAdIAAABQALB0APCPIgCA2IgCAjIgRD7QAAA8gLBuIi0AKQgxjTABi0IgBgNIAAgfQgCiSgQgyQgVgsgYg9IgFgNIgqhwQgXhHgPhDIgEgYIgoisIgbhoIgJgfIgShGIgIBnIAAABIgHBmIgFBBQgEArgCBLQgCBGAABRIABCEIABAZQACAsAEAdQAHBFgFCeIAAAcIgDCvQAAA8AIBgQADBRgLAXQgKAEgwAAQgyAAhcgFg");
	this.shape_400.setTransform(791.65,335.3439);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am2ssICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCIgeBBgTQANAHAMAJQBmBOgSCcQAABJAKBWIANCBIAHBIIAIBLIAeDDIABAdQAAAVADAdQgBAAABABQALB0APCPIgCA3IgDAiQgICMgIBvQAAA8gKBuIi0AKQgyjTAAi0IAAgNIAAgfQgDiSgQgyQgUgsgYg9IgFgNQgUg0gWg8QgYhIgOhCIgFgYQgRhQgWhcIgbhoIgJgfQgKgqgIgcIgIBnQAAABAAAAIgHBmIgFBBQgFArgBBLIgCCXIABCEIABAZQACAsADAdQAHBFgECeIAAAcIgDCvQgBA8AIBgQADBRgLAXQgUAKi0gLQgrjDghjSIgEgYQgRhsgKhpIgFhKIgBgpQgBgwAFgjQAGgmABgqIAAgfQABgugDgvQgHhpgNhiIgLhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_401.setTransform(791.65,335.3439);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#000000").s().p("AkhOBQgsjDghjSIgDgYQgShsgJhpIgGhKIgBgpQgBgwAFgjQAGgmABgqIAAgfQACgugEgvQgGhpgOhiIgKhQQgMhTgCgmIAAgEIAAkBICXAAQApAABdgLQBTgKBPgOIAPgDIAHgCQCHgeBCgTQANAHAMAJQBmBOgSCcQAABJAKBWIAMCBIAHBIIAJBLIAdDDIACAdQAAAVADAdIAAABIAaEDIgCA3IgDAiIgQD7QAAA8gLBuIi0AKQgxjTABi0IgBgNIAAgfQgDiSgQgyQgUgsgYg9IgFgNQgUg0gWg8QgXhIgPhCIgEgYQgShQgWhcIgbhoIgJgfIgShGIgIBnIAAABIgHBmIgFBBQgEArgCBLIgCCXIABCEIABAZQACAsAEAdQAHBFgFCeIAAAcIgDCvQAAA8AHBgQADBRgKAXQgKAEgwAAQgyAAhcgFg");
	this.shape_402.setTransform(791.65,335.3439);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAJBWIAOCBIAHBIIAJBLQAPBrAOBYIABAdQAAAVADAdQgBAAABABQAKB0AQCPIgCA3IgDAiQgICMgIBvQAAA8gLBuIi0AKQgxjTAAi0IAAgNIAAgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gVg8QgYhHgOhEIgFgXQgRhQgXhcIgbhoIgIgfQgLgqgHgcIgIBnQgBABABAAIgIBmIgFBBQgEArgCBLQgCBGAABRIACCEIABAZQABAsAEAdQAHBFgECeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgrjDghjSIgEgYQgQhsgKhpIgGhKIgBgpQAAgwAFgjQAFgmABgqIABgfIgDhdQgGhpgOhiIgKhQQgMhTgCgmIAAgEQAAhSABivg");
	this.shape_403.setTransform(791.625,335.3439);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#000000").s().p("AkiOBQgrjDghjSIgEgYQgQhsgKhpIgGhKIgBgpQAAgwAFgjQAFgmABgqIABgfIgDhdQgGhpgOhiIgKhQQgMhTgCgmIAAgEIABkBICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAJBWIAOCBIAHBIIAJBLQAPBrAOBYIABAdQAAAVADAdIAAABQAKB0AQCPIgCA3IgDAiQgICMgIBvQAAA8gLBuIi0AKQgxjTAAi0IAAgNIAAgfQgCiSgRgyQgUgsgYg9IgFgNQgUg0gVg8QgYhHgOhEIgFgXQgRhQgXhcIgbhoIgIgfIgShGIgIBnIAAABIgIBmIgFBBQgEArgCBLQgCBGAABRIACCEIABAZQABAsAEAdQAHBFgECeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgKAEgvAAQgzAAhcgFg");
	this.shape_404.setTransform(791.625,335.3439);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAJBWIANCBIAIBIIAJBLQAPBsANBXIACAdQAAAVACAdQAAAAABABQAKB0AQCPIgCA3IgDAiQgJCMgIBvQAAA8gKBuIi0AKQgyjTABi0IAAgNIgBgfQgCiSgQgyQgUgsgYg9IgGgNQgTg0gWg8QgXhHgPhEIgEgXQgRhQgXhdIgbhnIgIgfQgLgqgHgcIgIBnQgBABABAAIgIBmIgFBBQgEArgCBLQgDBGABBRIACCEIABAZIAEBJQAHBFgDCeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgrjDghjSIgEgYQgQhsgLhpQgDgngCgjIgBgpQAAgwAFgjQAFgmABgqIABgfIgDhdQgGhpgOhiIgKhQQgMhTgCgmIAAgEQAAhSABivg");
	this.shape_405.setTransform(791.625,335.3439);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#000000").s().p("AkiOBQgrjDghjSIgEgYQgQhsgLhpQgDgngCgjIgBgpQAAgwAFgjQAFgmABgqIABgfIgDhdQgGhpgOhiIgKhQQgMhTgCgmIAAgEIABkBICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQANAHAMAJQBmBOgSCcQAABJAJBWIANCBIAIBIIAJBLIAcDDIACAdQAAAVACAdIABABQAKB0AQCPIgCA3IgDAiIgRD7QAAA8gKBuIi0AKQgyjTABi0IAAgNIgBgfQgCiSgQgyQgUgsgYg9IgGgNQgTg0gWg8QgXhHgPhEIgEgXQgRhQgXhdIgbhnIgIgfIgShGIgIBnIAAABIgIBmIgFBBQgEArgCBLQgDBGABBRIACCEIABAZIAEBJQAHBFgDCeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgKAEgvAAQgzAAhcgFg");
	this.shape_406.setTransform(791.625,335.3439);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIAMCBIAIBIQADAlAGAmQAPBsANBXIACAdQAAAVADAdQgBAAABABQALB0AOCPIgBA3IgDAiQgICMgIBvQgBA8gKBuIi0AKQgxjTAAi0IAAgNIAAgfQgCiSgRgyQgUgsgYg9IgFgNQgUg1gVg7QgZhHgOhEIgEgXQgRhQgXhdIgbhnIgIgfQgLgqgHgcIgIBoQgBAAABAAIgIBmIgFBBQgEArgCBLQgCBGAABRIACCEIAAAZQACAsADAdQAHBFgDCeIgBAcIgDCvQgBA8AIBgQADBRgLAXQgUAKi0gLQgqjDgijSIgEgYQgRhtgKhoIgFhKIgBgpQAAgwAFgjQAGgmAAgqIABgfIgDhdQgGhpgOhiIgKhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_407.setTransform(791.6,335.3439);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#000000").s().p("AkiOBQgrjDggjSIgFgYQgQhtgLhoIgFhKIgBgpQAAgwAFgjQAGgmABgqIAAgfIgDhdQgGhpgOhiIgKhQQgMhTgBgmIAAgEIAAkBICWAAQAqAABcgLQBUgKBOgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBmBOgTCcQABBJAIBWIAOCBIAHBIQADAlAGAmIAdDDIABAdQAAAVACAdIAAABIAaEDIgBA3IgDAiQgICMgIBvQgBA8gLBuIi0AKQgwjTAAi0IgBgNIAAgfQgBiSgRgyQgUgsgYg9IgGgNQgUg1gUg7QgYhHgOhEIgFgXQgRhQgXhdIgahnIgJgfIgShGIgIBoIAAAAIgIBmIgFBBQgEArgCBLQgCBGABBRIABCEIABAZQABAsADAdQAHBFgDCeIAAAcIgECvQAAA8AHBgQAEBRgMAXQgKAEgwAAQgyAAhcgFg");
	this.shape_408.setTransform(791.6,335.3439);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQApAABdgLQBTgKBPgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIAMCBIAIBIIAJBMQAPBqANBYIACAdQAAAVADAdQgBAAABABQAKB0APCQIgBA2IgDAiQgJCMgIBvQAAA8gKBuIi1AKQgxjTABi0IAAgNIgBgfQgCiSgQgyQgUgsgYg9IgFgOQgUgzgVg8QgZhHgOhEIgEgXQgRhQgXhdIgbhnIgIgfQgLgqgHgcIgIBoQgBAAABAAIgIBmIgFBBQgEArgCBLQgCBGAABRIABCEIABAZQACAsADAdQAHBFgECeIAAAcIgECvQAAA8AIBgQADBRgLAXQgUAKi0gLQgrjDghjSIgEgYQgRhtgKhoIgFhKIgBgpQgBgwAGgjQAGgmAAgqIABgfIgDhdQgGhpgOhiIgKhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_409.setTransform(791.6,335.3439);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#000000").s().p("AkiOBQgrjDghjSIgEgYQgQhtgLhoIgFhKIgBgpQAAgwAFgjQAGgmABgqIAAgfIgDhdQgGhpgOhiIgKhQQgMhTgBgmIAAgEIAAkBICWAAQAqAABcgLQBUgKBOgOIAPgDIAIgCQCHgeBBgTQAOAHAMAJQBmBOgTCcQABBJAIBWIAOCBIAHBIIAJBMIAdDCIABAdQgBAVADAdIAAABQALB0APCQIgBA2IgDAiIgRD7QgBA8gKBuIi0AKQgxjTAAi0IAAgNIAAgfQgCiSgQgyQgUgsgYg9IgGgOQgUgzgUg8QgYhHgOhEIgFgXQgRhQgXhdIgahnIgJgfIgShGIgIBoIAAAAIgIBmIgFBBQgEArgCBLQgCBGABBRIABCEIABAZQABAsADAdQAIBFgECeIgBAcIgECvQAAA8AIBgQAEBRgMAXQgKAEgwAAQgyAAhcgFg");
	this.shape_410.setTransform(791.6,335.3439);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIANCBIAHBIQADAlAGAnQAPBqAOBYIABAdQAAAVACAdQAAAAABABQAKB0APCQIgCA2IgCAiQgJCMgIBvQAAA8gLBuIi0AKQgxjTABi0IgBgNIAAgfQgCiSgQgyQgUgsgYg9IgGgOQgTgzgVg8QgYhHgOhEIgFgXIgoitIgahnIgJgfQgKgqgIgcIgIBoQAAAAAAAAIgHBmIgFBBQgFArgCBLQgCBGABBRIABCEIABAZQABAsAEAdQAHBFgECeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgrjDghjSIgDgYQgRhtgKhoIgGhKIgBgpQAAgwAFgjQAGgmABgqIAAgfIgDhdQgGhpgNhiIgLhQQgMhTgBgmIAAgEQAAhSAAivg");
	this.shape_411.setTransform(791.575,335.3439);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#000000").s().p("AkiOBQgrjDghjSIgDgYQgRhtgKhoIgGhKIgBgpQAAgwAFgjQAGgmABgqIAAgfIgDhdQgGhpgNhiIgLhQQgMhTgBgmIAAgEIAAkBICWAAQAqAABcgLQBUgKBOgOIAQgDIAHgCQCHgeBBgTQAOAHAMAJQBmBOgSCcQAABJAJBWIANCBIAHBIQADAlAGAnIAdDCIABAdQAAAVACAdIABABQAKB0APCQIgCA2IgCAiIgRD7QAAA8gLBuIi0AKQgxjTABi0IgBgNIAAgfQgCiSgQgyQgUgsgYg9IgGgOQgTgzgVg8QgYhHgOhEIgFgXIgoitIgahnIgJgfIgShGIgIBoIAAAAIgHBmIgFBBQgFArgCBLQgCBGABBRIABCEIABAZQABAsAEAdQAHBFgECeIgBAcIgDCvQAAA8AHBgQAEBRgMAXQgKAEgvAAQgzAAhcgFg");
	this.shape_412.setTransform(791.575,335.3439);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCbQAABKAJBWIANCAIAHBJQADAlAGAmIAcDCIACAeQAAAUACAdQAAABAAABQAMB0AOCPIgCA2IgCAjQgJCLgJBwQAAA8gKBuIi0AJQgxjSAAi0IAAgOIAAgfQgCiRgQgyQgVgsgXg+IgGgNQgTg0gWg8QgXhHgOhDIgFgYIgoisIgahnIgJggQgKgqgIgbIgIBnQAAABAAAAIgHBmIgFBBQgFArgCBKQgCBGABBSIABCDIABAZQABAtAEAcQAHBFgECeIgBAcIgDCwQgBA8AIBgQADBRgLAXQgUAJi0gKQgrjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAFgjQAFgmACgqIAAggIgDhdQgGhpgNhiIgLhPQgMhTgBgnIAAgDQAAhSAAivg");
	this.shape_413.setTransform(791.575,335.3506);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#000000").s().p("AkiOBQgrjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAFgjQAFgmACgqIAAggIgDhdQgGhpgNhiIgLhPQgMhTgBgnIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCbQAABKAJBWIANCAIAHBJQADAlAGAmIAcDCIACAeQAAAUACAdIAAACIAaEDIgCA2IgCAjIgSD7QAAA8gKBuIi0AJQgxjSAAi0IAAgOIAAgfQgCiRgQgyQgVgsgXg+IgGgNIgphwQgXhHgOhDIgFgYIgoisIgahnIgJggIgShFIgIBnIAAABIgHBmIgFBBQgFArgCBKQgCBGABBSIABCDIABAZQABAtAEAcQAHBFgECeIgBAcIgDCwQgBA8AIBgQADBRgLAXQgKAFgtAAQgzAAhegGg");
	this.shape_414.setTransform(791.575,335.3506);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQAqAABcgLQBUgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLQAPBrAOBYIABAdQAAAVADAdQgBAAABABQAKB0APCPIgCA3IgCAiQgJCMgIBvQgBA8gKBuIi0AJQgxjSABi0IgBgOIAAgfQgCiRgQgyQgUgsgYg+IgFgNQgUg0gVg8QgXhHgPhDIgFgYIgoisIgahnIgJggQgKgqgIgbIgIBnQAAABAAAAIgHBmIgFBBQgFArgCBKQgCBGABBSIABCDIABAZQABAtAEAcQAGBFgDCfIgBAbIgDCwQgBA8AIBgQADBRgLAXQgUAJi0gKQgrjEghjRIgEgYQgQhugLhnIgFhKIgBgpQAAgwAFgjQAFgmACgqIAAggIgDhdQgGhpgNhiIgLhPQgMhTgBgnIAAgDQAAhSAAivg");
	this.shape_415.setTransform(791.55,335.3506);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#000000").s().p("AkiOBQgrjEghjRIgDgYQgRhugKhnIgGhKIAAgpQgBgwAFgjQAFgmACgqIAAggIgChdQgHhpgNhiIgKhPQgMhTgCgnIAAgDIAAkBICXAAQApAABdgLQBTgKBPgPIAPgDIAHgBQCHgeBCgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLIAcDDIACAdQAAAVADAdIAAABQAKB0APCPIgCA3IgCAiIgSD7QAAA8gKBuIi0AJQgyjSABi0IAAgOIgBgfQgBiRgRgyQgTgsgZg+IgEgNQgVg0gVg8QgWhHgPhDIgFgYIgoisIgahnIgJggIgShFIgIBnIAAABIgHBmIgFBBQgFArgCBKQgBBGAABSIABCDIABAZQACAtADAcQAGBFgDCfIgBAbIgDCwQgBA8AIBgQADBRgLAXQgKAFgtAAQgzAAhegGg");
	this.shape_416.setTransform(791.55,335.3506);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am1ssICWAAQAqAABcgLQBUgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLQAPBrAOBYIABAdQAAAVADAdQgBAAABABQAKB0APCPIgCA3IgCAiQgJCMgJBvQAAA8gLBuIi0AJQgxjSABi0IAAgOIAAgfQgCiRgQgyQgUgsgYg+IgGgNQgTg0gVg8QgYhHgOhDIgFgYIgoisIgahnIgJggQgKgqgIgbIgIBnQAAABAAAAIgHBmIgFBBQgFArgCBKQgCBGABBSIABCDIABAZIAEBJQAHBFgDCfIgBAbIgECwQAAA8AHBgQAEBRgMAXQgUAJi0gKQgqjEghjRIgEgYQgRhugKhnQgDgngCgjIgBgpQAAgwAFgjQAFgmACgqIAAggIgDhdQgGhpgNhiIgLhPQgMhTgBgnIAAgDQAAhSAAivg");
	this.shape_417.setTransform(791.55,335.3506);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#000000").s().p("AkjOBQgqjEghjRIgDgYQgShugJhnQgEgngCgjIAAgpQgBgwAFgjQAFgmACgqIAAggIgChdQgHhpgNhiIgKhPQgMhTgCgnIAAgDIAAkBICXAAQApAABdgLQBTgKBPgPIAPgDIAHgBQCHgeBCgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLIAcDDIABAdQAAAVAEAdIAAABQAKB0APCPIgDA3IgBAiIgSD7QgBA8gKBuIi0AJQgxjSABi0IgBgOIAAgfQgBiRgRgyQgTgsgZg+IgFgNQgTg0gWg8QgXhHgPhDIgEgYIgoisIgahnIgJggIgShFIgIBnIAAABIgHBmIgFBBQgFArgCBKQgBBGAABSIABCDIABAZIAFBJQAGBFgDCfIgBAbIgDCwQAAA8AGBgQAEBRgLAXQgKAFguAAQgyAAhfgGg");
	this.shape_418.setTransform(791.55,335.3506);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLQAPBrANBYIACAdQAAAVACAdQAAAAABABQAKB0APCPIgCA3IgDAiQgJCMgIBvQAAA8gLBuIi0AJQgxjSABi0IAAgOIgBgfQgBiRgQgyQgVgtgXg9IgGgNQgTg0gWg8QgXhHgOhDIgFgYIgnisIgbhnIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgBBKIgCCYIABCDIABAZQABAtAEAcQAHBFgECfIgBAbIgDCwQgBA8AIBgQADBRgLAXQgUAKi0gLQgrjEghjRIgDgYQgRhugKhnIgGhKIAAgpQgBgwAFgjQAGgmABgqIABggIgDhdQgHhpgNhiIgLhPQgLhTgCgnIAAgDQAAhSABivg");
	this.shape_419.setTransform(791.525,335.3631);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#000000").s().p("AkiOBQgrjEghjRIgDgYQgRhugKhnIgGhKIAAgpQgBgwAFgjQAGgmABgqIABggIgDhdQgHhpgNhiIgLhPQgLhTgCgnIAAgDIABkBICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLIAcDDIACAdQAAAVACAdIABABIAZEDIgCA3IgDAiIgRD7QAAA8gLBuIi0AJQgxjSABi0IAAgOIgBgfQgBiRgQgyQgVgtgXg9IgGgNIgphwQgXhHgOhDIgFgYIgnisIgbhnIgIggIgShFIgIBnIAAABIgIBmIgFBBQgFArgBBKIgCCYIABCDIABAZQABAtAEAcQAHBFgECfIgBAbIgDCwQgBA8AIBgQADBRgLAXQgKAFguAAQgyAAhegGg");
	this.shape_420.setTransform(791.525,335.3631);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLQAPBrANBYIACAdQAAAVACAdQAAAAAAABQALB0APCPIgDA3IgCAiQgJCMgIBvQgBA8gKBuIi0AJQgxjSABi0IgBgOIAAgfQgBiRgRgyQgUgtgYg9IgFgNQgUg0gVg8QgXhIgOhCIgFgYQgRhQgWhcIgbhnIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgBBKIgCCYIABCDIABAZQABAtAEAcQAHBFgECfIgBAcIgDCvQgBA8AIBgQADBRgLAXQgUAKi0gLQgrjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAFgjQAGgmABgqIAAggQABgtgDgwQgHhpgNhiIgLhPQgLhTgCgnIAAgDQAAhSABivg");
	this.shape_421.setTransform(791.525,335.3631);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#000000").s().p("AkiOBQgrjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAFgjQAGgmABgqIAAggQABgtgDgwQgHhpgNhiIgLhPQgLhTgCgnIAAgDIABkBICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBLIAcDDIACAdQAAAVACAdIAAABQALB0APCPIgDA3IgCAiIgRD7QgBA8gKBuIi0AJQgxjSABi0IgBgOIAAgfQgBiRgRgyQgUgtgYg9IgFgNQgUg0gVg8QgXhIgOhCIgFgYQgRhQgWhcIgbhnIgIggIgShFIgIBnIAAABIgIBmIgFBBQgFArgBBKIgCCYIABCDIABAZQABAtAEAcQAHBFgECfIgBAcIgDCvQgBA8AIBgQADBRgLAXQgKAFguAAQgyAAhegGg");
	this.shape_422.setTransform(791.525,335.3631);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIIAJBLQAPBrAMBYIACAdQgBAVAEAdQgBAAABABQAKB0APCQIgCA2IgDAiQgJCMgIBvQgBA8gLBuIi0AJQgxjSACi0IAAgOIgBgfQgCiRgQgyQgUgtgYg9IgFgNQgUg0gVg8QgXhIgOhCIgFgYQgRhQgWhcIgbhnIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgBBKQgCBGAABSIABCDIABAZQABAtAEAcQAHBFgECfIgBAcIgECvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgqjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAFgjQAGgmABgqIAAggQABgtgDgwQgHhpgNhiIgLhPQgLhTgCgnIAAgDQAAhSABivg");
	this.shape_423.setTransform(791.5,335.3631);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#000000").s().p("AkiOBQgrjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAGgjQAFgmABgqIABggQAAgtgDgwQgHhpgNhiIgLhPQgLhTgBgnIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgTCcQABBJAIBWIAOCBIAGBIIAJBLIAdDDIABAdQAAAVADAdIAAABIAZEEIgCA2IgDAiIgSD7QAAA8gLBuIi0AJQgxjSACi0IAAgOIgBgfQgCiRgPgyQgVgtgXg9IgGgNQgUg0gUg8QgYhIgOhCIgFgYQgRhQgWhcIgahnIgJggIgShFIgIBnIAAABIgIBmIgFBBQgEArgCBKQgCBGAABSIABCDIABAZQACAtADAcQAHBFgECfIAAAcIgFCvQAAA8AIBgQADBRgMAXQgJAFguAAQgyAAhegGg");
	this.shape_424.setTransform(791.5,335.3631);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIIAIBLQAPBrANBYIABAdQAAAVADAdQAAAAABABQAKB0APCQIgDA2IgCAiQgKCMgIBvQAAA8gLBuIi0AJQgxjSACi0IgBgOIAAgfQgCiRgQgzQgUgsgYg9IgFgNQgUg0gVg8QgYhHgNhEIgFgXQgRhQgXhcIgahnIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgBBKQgCBGAABSIABCDIABAZQABAtAEAcQAHBFgECfIgBAcIgECvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgqjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAFgjQAGgmABgqIAAggIgChdQgHhpgNhiIgLhPQgLhTgCgnIAAgDQAAhSABivg");
	this.shape_425.setTransform(791.5,335.3631);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#000000").s().p("AkiOBQgrjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAGgjQAFgmABgqIABggIgDhdQgHhpgNhiIgLhPQgLhTgBgnIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgTCcQABBJAIBWIAOCBIAGBIIAJBLIAdDDIABAdQAAAVACAdIABABQAKB0APCQIgDA2IgDAiIgRD7QAAA8gLBuIi0AJQgwjSABi0IgBgOIAAgfQgCiRgQgzQgUgsgXg9IgGgNQgUg0gUg8QgZhHgNhEIgFgXQgRhQgWhcIgahnIgJggIgShFIgIBnIAAABIgIBmIgFBBQgEArgCBKQgCBGAABSIABCDIABAZQACAtADAcQAHBFgECfIAAAcIgFCvQAAA8AIBgQADBRgMAXQgJAFguAAQgyAAhegGg");
	this.shape_426.setTransform(791.5,335.3631);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIQADAlAFAmQAPBsANBXIACAdQAAAVACAdQAAAAAAABQALB0AOCQIgCA2IgCAiQgJCMgJBvQAAA8gLBuIi0AJQgxjSABi0IAAgOIAAgfQgCiRgQgzQgUgsgYg9IgFgNQgUg0gVg8QgXhHgOhEIgFgXIgnitIgahmIgJggQgKgqgIgbIgIBnQAAABAAAAIgHBmIgGBBQgEArgCBKQgDBGABBSIABCEIABAYQACAtADAcQAGBFgDCfIgBAcIgDCvQgBA8AIBgQADBRgLAXQgVAKizgLQgrjEghjRIgDgYQgRhugKhnIgFhKIgBgpQgBgwAFgjQAGgmABgqIABggIgDhdQgGhpgNhiIgLhPQgLhTgCgnIAAgDQAAhSAAivg");
	this.shape_427.setTransform(791.475,335.3631);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#000000").s().p("AkiOBQgrjEghjRIgDgYQgRhugKhnIgFhKIgBgpQgBgwAFgjQAGgmABgqIABggIgDhdQgGhpgNhiIgLhPQgLhTgCgnIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIQADAlAFAmIAcDDIACAdQAAAVACAdIAAABIAZEEIgCA2IgCAiIgSD7QAAA8gLBuIi0AJQgxjSABi0IAAgOIAAgfQgCiRgQgzQgUgsgYg9IgFgNQgUg0gVg8QgXhHgOhEIgFgXIgnitIgahmIgJggIgShFIgIBnIAAABIgHBmIgGBBQgEArgCBKQgDBGABBSIABCEIABAYQACAtADAcQAGBFgDCfIgBAcIgDCvQgBA8AIBgQADBRgLAXQgKAFguAAQgyAAhegGg");
	this.shape_428.setTransform(791.475,335.3631);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIQACAlAGAmQAPBsANBXIACAdQgBAVADAdQAAAAAAACQALBzAOCQIgCA2IgDAjQgJCLgIBvQgBA8gKBuIi0AJQgxjSABi0IAAgOIAAgfQgCiRgQgzQgUgsgYg9IgFgNQgUg0gVg8QgXhHgOhEIgFgXIgnitIgahmIgJggQgKgqgIgbIgIBnQAAABAAAAIgHBmIgGBBQgEArgCBKQgDBGABBSIABCEIABAYIAFBJQAHBFgECfIgBAcIgDCvQgBA8AHBgQAEBRgMAXQgUAKi0gLQgqjEghjRIgDgYQgRhugKhnQgEgngBgjIgBgpQgBgwAFgjQAGgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhSgCgnIAAgDQAAhSAAivg");
	this.shape_429.setTransform(791.475,335.3631);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#000000").s().p("AkjOBQgqjEghjRIgDgYQgRhugKhnQgEgngBgjIgBgpQgBgwAFgjQAGgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhSgCgnIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIQACAlAGAmIAcDDIACAdQgBAVADAdIAAACIAZEDIgCA2IgDAjIgRD6QgBA8gKBuIi0AJQgxjSABi0IAAgOIAAgfQgCiRgQgzQgUgsgYg9IgFgNQgUg0gVg8QgXhHgOhEIgFgXIgnitIgahmIgJggIgShFIgIBnIAAABIgHBmIgGBBQgEArgCBKQgDBGABBSIABCEIABAYIAFBJQAHBFgECfIgBAcIgDCvQgBA8AHBgQAEBRgMAXQgJAFguAAQgyAAhfgGg");
	this.shape_430.setTransform(791.475,335.3631);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIQADAlAGAmQAPBsAMBXIACAdQAAAVACAdQAAABABABQAKBzAOCQIgCA2IgCAjQgKCLgIBvQgBA8gLBuIi0AJQgwjSABi0IgBgOIAAgfQgBiRgQgzQgUgsgYg9IgFgNQgUg1gVg7QgXhHgOhEIgFgXIgnitIgahmIgJggQgKgqgIgbIgIBnQAAABAAAAIgHBmIgGBBQgEArgCBKQgDBHABBRIABCEIABAYQABAtAEAcQAHBGgECeIgBAcIgECvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgqjEghjRIgEgYQgQhugKhnIgGhKIAAgpQgBgwAFgjQAGgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhSgCgnIAAgDQAAhSAAivg");
	this.shape_431.setTransform(791.45,335.3631);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#000000").s().p("AkjOBQgqjEggjRIgFgYQgQhugKhnIgFhKIgBgpQgBgwAFgjQAGgmABgqIABggIgChdQgHhpgNhiIgLhQQgLhSgCgnIAAgDIAAkBICXAAQApAABdgLQBTgKBPgPIAPgDIAHgBQCHgeBCgUQANAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIQADAlAGAmIAbDDIABAdQABAVACAdIAAACQALBzAOCQIgCA2IgCAjIgSD6QgBA8gLBuIi0AJQgwjSABi0IgBgOIAAgfQgBiRgQgzQgUgsgYg9IgFgNIgphwQgWhHgPhEIgEgXIgoitIgahmIgJggIgShFIgIBnIAAABIgHBmIgFBBQgFArgCBKQgCBHAABRIABCEIABAYQABAtAEAcQAHBGgECeIgBAcIgDCvQAAA8AGBgQAEBRgMAXQgJAFguAAQgyAAhfgGg");
	this.shape_432.setTransform(791.45,335.3631);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Am0ssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIANCBIAGBIIAKBMQAPBqAMBYIACAeQAAAUACAdQgBABABABQALBzAOCQIgCA2IgDAjQgJCLgIBvQgBA8gLBuIi0AJQgwjSABi0IgBgOIAAgfQgBiRgQgzQgUgsgYg9IgFgNQgUg1gVg7QgYhHgNhEIgFgXIgnitIgahmIgJggQgKgqgIgbIgIBnQAAABAAAAIgHBmIgGBBQgEArgCBKQgCBHAABRIABCEIABAZQABAsAEAdQAHBFgECeIgBAcIgECvQAAA8AHBgQADBRgLAXQgUAKi0gLQgqjEghjRIgEgYQgQhugKhnIgGhKIgBgpQAAgwAFgjQAGgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhSgCgnIAAgDQAAhSAAivg");
	this.shape_433.setTransform(791.45,335.3631);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#000000").s().p("AkjOBQgqjEggjRIgFgYQgQhugKhnIgFhKIgBgpQAAgwAEgjQAGgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhSgCgnIAAgDIAAkBICXAAQApAABdgLQBTgKBPgPIAPgDIAHgBQCHgeBCgUQANAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBIIAJBMIAbDCIABAeQABAUACAdIAAACIAZEDIgCA2IgDAjIgRD6QgBA8gLBuIi0AJQgwjSABi0IgBgOIAAgfQgBiRgQgzQgUgsgYg9IgFgNQgUg1gVg7QgYhHgNhEIgEgXIgoitIgahmIgJggIgShFIgIBnIAAABIgHBmIgFBBQgFArgCBKQgCBHAABRIABCEIABAZQACAsADAdQAHBFgECeIgBAcIgDCvQgBA8AHBgQAEBRgMAXQgKAFgtAAQgzAAhegGg");
	this.shape_434.setTransform(791.45,335.3631);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBMIAbDCIACAeQAAAUACAdQAAABAAABQALBzAOCQIgCA2IgDAjQgJCLgJBwQAAA8gLBtIi0AJQgxjSACi0IgBgOIAAgfQgBiRgQgzQgUgsgYg9IgFgNQgUg1gVg7QgXhHgOhEIgFgXQgQhQgXhdIgahmIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgCBKQgCBHABBRIABCEIAAAZQACAsADAdQAHBFgECeIAAAcIgECvQgBA8AHBgQAEBRgMAXQgUAKi0gLQgqjEghjRIgDgYQgRhugKhnIgFhKIgBgpQAAgwAFgjQAFgmACgqIAAggIgDhdQgGhpgNhiIgLhQQgLhSgCgnIAAgDQAAhSABivg");
	this.shape_435.setTransform(791.425,335.3631);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f("#000000").s().p("AkjOBQgqjEghjRIgDgYQgRhugKhnIgFhKIgBgpQAAgwAFgjQAFgmACgqIAAggIgDhdQgGhpgNhiIgLhQQgLhSgCgnIAAgDIABkBICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBMIAbDCIACAeQAAAUACAdIAAACIAZEDIgCA2IgDAjIgSD7QAAA8gLBtIi0AJQgxjSACi0IgBgOIAAgfQgBiRgQgzQgUgsgYg9IgFgNIgphwQgXhHgOhEIgFgXQgQhQgXhdIgahmIgIggIgShFIgIBnIAAABIgIBmIgFBBQgFArgCBKQgCBHABBRIABCEIAAAZQACAsADAdQAHBFgECeIAAAcIgECvQgBA8AHBgQAEBRgMAXQgJAFguAAQgyAAhfgGg");
	this.shape_436.setTransform(791.425,335.3631);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBMQAOBqANBYIACAeQgBAUADAdQAAABAAABQAKBzAPCQIgDA2IgCAjQgJCLgJBwQgBA8gKBuIi1AIQgwjSABi0IAAgOIAAgfQgBiRgQgzQgUgsgYg9IgFgOQgUgzgVg8QgXhHgOhEIgFgXQgQhQgXhdIgahmIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgCBKIgCCYIABCEIABAZQACAsADAdQAHBFgECeIgBAcIgECvQAAA8AHBgQAEBRgMAXQgUAKi0gLQgqjEghjRIgDgYQgRhugKhnIgFhKIgBgpQgBgwAGgjQAFgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgDQAAhSABivg");
	this.shape_437.setTransform(791.425,335.3631);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f("#000000").s().p("AkjOBQgqjEghjRIgDgYQgRhugKhnIgFhKIgBgpQgBgwAGgjQAFgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgDIABkBICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBIIAJBMIAbDCIACAeQgBAUADAdIAAACQAKBzAPCQIgDA2IgCAjQgJCLgJBwQgBA8gKBuIi1AIQgwjSABi0IAAgOIAAgfQgBiRgQgzQgUgsgYg9IgFgOQgUgzgVg8QgXhHgOhEIgFgXQgQhQgXhdIgahmIgIggIgShFIgIBnIAAABIgIBmIgFBBQgFArgCBKIgCCYIABCEIABAZQACAsADAdQAHBFgECeIgBAcIgECvQAAA8AHBgQAEBRgMAXQgKAFgtAAQgzAAhegGg");
	this.shape_438.setTransform(791.425,335.3631);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBIIAJBMQAPBqANBYIAAAeQAAAUADAdQAAABAAABQALBzAOCQIgDA2IgCAjQgJCLgJBwQAAA8gLBuIi0AIQgxjSABi0IAAgOIAAgfQgCiRgQgzQgUgsgXg9IgFgOQgUgzgVg8QgXhHgOhEIgFgXQgQhQgXhdIgahmIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgCBKIgCCYIABCEIABAZQACAsADAdQAGBFgDCeIgBAcIgECvQAAA8AHBgQADBRgLAXQgUAKi0gLQgqjEghjRIgEgYQgQhugKhnIgFhKIgBgpQgBgwAGgjQAFgmABgqIABggIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgDQAAhSABivg");
	this.shape_439.setTransform(791.4,335.3631);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f("#000000").s().p("AkjOBQgqjEghjRIgDgYQgRhugKhnIgFhKIgBgpQAAgwAFgjQAFgmACgqIABggIgEhdQgFhpgOhiIgLhQQgLhTgBgmIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgTCcQABBJAIBWIANCBIAHBIIAIBMIAcDCIACAeQAAAUACAdIAAACIAZEDIgDA2IgCAjQgJCLgJBwQAAA8gLBuIi0AIQgxjSACi0IgBgOIAAgfQgBiRgQgzQgVgsgXg9IgFgOQgUgzgUg8QgYhHgOhEIgFgXQgQhQgWhdIgahmIgJggIgShFIgIBnIAAABIgIBmIgFBBQgEArgCBKIgDCYIACCEIABAZQABAsADAdQAHBFgECeIgBAcIgECvQAAA8AHBgQADBRgLAXQgKAFgtAAQgzAAhegGg");
	this.shape_440.setTransform(791.4,335.3631);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBIQADAlAGAnQAPBqANBYIAAAeQAAAUADAdQAAABAAABQAKBzAPCQIgDA2IgCAjQgKCLgIBwQgBA8gLBuIi0AIQgxjSACi0IAAgOIAAgfQgCiRgQgzQgUgsgXg9IgGgOQgTgzgVg8QgYhIgNhDIgFgXIgnitIgahmIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgCBKIgCCYIABCEIABAZIAFBJQAHBFgECeIgBAcIgECvQAAA8AHBgQADBRgLAXQgUAKi0gLQgqjEghjRIgEgYQgQhugKhnQgEgngBgjIgBgpQgBgwAGgkQAFglABgqIABggQABgtgEgwQgGhpgNhiIgLhQQgLhTgCgmIAAgDQAAhSABivg");
	this.shape_441.setTransform(791.4,335.3631);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f("#000000").s().p("AkjOBQgqjEghjRIgDgYQgRhugKhnQgEgngBgjIgBgpQAAgwAFgkQAFglACgqIAAggQABgtgEgwQgGhpgNhiIgLhQQgLhTgBgmIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAPgDIAIgBQCHgeBBgUQAOAHAMAKQBmBOgTCcQABBJAIBWIANCBIAHBIQADAlAFAnIAcDCIACAeQAAAUACAdIAAACQAKBzAPCQIgDA2IgCAjIgSD7QgBA8gLBuIi0AIQgwjSABi0IgBgOIAAgfQgBiRgPgzQgVgsgXg9IgGgOQgTgzgUg8QgYhIgOhDIgFgXIgmitIgahmIgJggIgShFIgIBnIAAABIgIBmIgFBBQgEArgCBKIgDCYIACCEIABAZIAEBJQAHBFgECeIgBAcIgECvQAAA8AHBgQADBRgLAXQgKAFgtAAQgzAAhegGg");
	this.shape_442.setTransform(791.4,335.3631);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBIQADAmAGAmIAbDCIACAeQgBAUADAdQAAABAAABQAKB0AOCPIgCA2IgDAjQgJCLgJBwQAAA8gLBuIi0AIQgwjSABi0IAAgOIAAgfQgCiRgPgzQgUgsgYg9IgFgOQgUgzgVg8QgXhIgOhDIgEgXIgnitIgahmIgJggQgKgqgIgbIgIBnQAAABAAAAIgIBmIgFBBQgEArgCBKQgCBHAABRIABCEIABAZQABAsADAdQAHBFgECeIAAAcIgECvQgBA8AHBgQADBRgLAXQgUAKi0gLQgqjEghjSIgDgXQgRhugKhnIgFhKIgBgpQAAgwAFgkQAGgmABgpIAAggQABgtgDgwQgHhpgNhiIgKhQQgLhTgCgmIAAgDQAAhSAAivg");
	this.shape_443.setTransform(791.375,335.3631);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#000000").s().p("AkjOBQgqjEghjSIgDgXQgRhugKhnIgFhKIgBgpQAAgwAFgkQAGgmABgpIAAggQABgtgDgwQgHhpgNhiIgKhQQgLhTgCgmIAAgDIAAkBICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBIQADAmAGAmIAbDCIACAeQgBAUADAdIAAACQAKB0AOCPIgCA2IgDAjQgJCLgJBwQAAA8gLBuIi0AIQgwjSABi0IAAgOIAAgfQgCiRgPgzQgUgsgYg9IgFgOQgUgzgVg8QgXhIgOhDIgEgXIgnitIgahmIgJggIgShFIgIBnIAAABIgIBmIgFBBQgEArgCBKQgCBHAABRIABCEIABAZQABAsADAdQAHBFgECeIAAAcIgECvQgBA8AHBgQADBRgLAXQgKAFguAAQgyAAhegGg");
	this.shape_444.setTransform(791.375,335.3631);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBJQADAlAGAmIAbDCIABAeQAAAUADAdQgBABABABQAKB0AOCPIgCA3IgDAiQgJCLgJBwQgBA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQgBiRgQgzQgUgsgXg9IgFgOQgUgzgVg8QgXhIgOhDIgEgYIgnisIgahmIgJggQgKgqgIgbIgIBnQAAABAAAAIgIBmIgFBBQgEArgCBKQgCBHAABRIABCEIABAZQABAsADAdQAHBFgECeIgBAcIgECvQAAA8AHBgQADBRgLAXQgUAKi0gLQgqjEghjSIgDgYQgRhsgKhoIgFhKIgBgpQAAgwAFgkQAFgmACgpIAAggIgChdQgHhpgNhiIgKhQQgLhTgCgmIAAgEQAAhRAAivg");
	this.shape_445.setTransform(791.375,335.3631);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#000000").s().p("AkjOBQgqjEghjSIgDgYQgRhsgKhoIgFhKIgBgpQAAgwAFgkQAFgmACgpIAAggIgChdQgHhpgNhiIgKhQQgLhTgCgmIAAgEIAAkAICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUQAOAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBJQADAlAGAmIAbDCIABAeQAAAUADAdIAAACIAYEDIgCA3IgDAiQgJCLgJBwQgBA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQgBiRgQgzQgUgsgXg9IgFgOQgUgzgVg8QgXhIgOhDIgEgYIgnisIgahmIgJggIgShFIgIBnIAAABIgIBmIgFBBQgEArgCBKQgCBHAABRIABCEIABAZQABAsADAdQAHBFgECeIgBAcIgECvQAAA8AHBgQADBRgLAXQgKAFguAAQgyAAhegGg");
	this.shape_446.setTransform(791.375,335.3631);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCIgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIANCBIAHBJQACAlAGAmQAPBqAMBYIACAeQAAAUACAeQAAAAAAABQAKB0AOCPIgDA3IgCAiQgJCMgJBvQAAA8gLBuIi1AIQgwjSACi0IAAgOIAAgfQgCiRgPgzQgUgsgYg9IgFgOQgUgzgUg9QgYhHgOhDIgFgYQgQhPgXhdIgZhmIgJggQgKgqgIgbIgIBnQAAABAAAAIgIBmIgFBBQgEArgCBKQgCBHAABRIABCEIAAAZQACAsADAdQAHBFgECeIgBAcIgECvQAAA8AHBhQADBQgLAXQgVAKizgLQgqjEghjSIgDgYQgRhsgKhoIgFhLIgBgpQAAgwAFgjQAFgmACgpIAAggIgChdQgHhpgNhiIgKhQQgLhTgCgmIAAgEQAAhRAAivg");
	this.shape_447.setTransform(791.35,335.3701);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f("#000000").s().p("AkjOBQgqjEggjSIgEgYQgRhsgKhoIgFhLIgBgpQAAgwAFgjQAFgmACgpIAAggIgChdQgGhpgNhiIgLhQQgLhTgCgmIAAgEIAAkAICXAAQApAABdgLQBTgKBPgPIAPgDIAHgBQCHgeBCgUQANAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAIBJQACAlAGAmIAcDCIABAeQAAAUACAeIAAABIAYEDIgCA3IgDAiQgJCMgJBvQAAA8gMBuIi0AIQgwjSACi0IAAgOIAAgfQgCiRgPgzQgVgsgXg9IgFgOQgUgzgVg9QgXhHgNhDIgGgYQgQhPgXhdIgZhmIgJggIgShFIgIBnIAAABIgIBmIgEBBQgFArgCBKQgCBHAABRIABCEIAAAZQACAsAEAdQAHBFgFCeIAAAcIgFCvQAAA8AHBhQAEBQgMAXQgKAFgrAAQgzAAhggGg");
	this.shape_448.setTransform(791.35,335.3701);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmzssICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCIgeBBgUQANAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLQAPBrAMBYIACAdQAAAVACAdQAAAAAAABQAKB0AOCPIgDA3IgCAiQgJCMgJBvQgBA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQgBiRgQgzQgUgsgXg9IgFgOQgUgzgUg9QgYhHgOhDIgFgYQgQhPgXhdIgZhmIgJggQgKgqgIgbIgIBnQAAABAAAAIgIBmIgFBBQgEArgCBLQgCBGAABRIAACEIABAZQACAsADAdQAGBFgDCeIgBAcIgECvQAAA8AHBhQADBQgMAXQgUAKi0gLQgpjEghjSIgEgYQgQhsgKhoIgFhLIgBgpQAAgwAFgjQAFgmACgpIAAggIgChdQgHhpgNhiIgKhQQgLhTgCgmIAAgEQAAhRAAivg");
	this.shape_449.setTransform(791.35,335.3701);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#000000").s().p("AkkOBQgpjEggjSIgFgYQgQhsgKhoIgFhLIgBgpQgBgwAGgjQAFgmACgpIAAggIgChdQgGhpgNhiIgLhQQgLhTgCgmIAAgEIAAkAICXAAQApAABdgLQBTgKBPgPIAPgDIAHgBQCHgeBCgUQANAHAMAKQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIACAdQAAAVABAdIABABIAYEDIgCA3IgDAiQgKCMgJBvQAAA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQgBiRgQgzQgUgsgYg9IgEgOQgUgzgVg9QgXhHgNhDIgGgYQgQhPgXhdIgZhmIgJggIgShFIgIBnIAAABIgIBmIgEBBQgFArgCBLQgCBGAABRIAACEIABAZQACAsAEAdQAGBFgECeIAAAcIgFCvQAAA8AHBhQADBQgMAXQgJAFgrAAQgzAAhhgGg");
	this.shape_450.setTransform(791.35,335.3701);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmyssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLQAPBrAMBYIACAdQgBAVADAdQgBAAABABQAKB0AOCQIgDA2IgCAiQgKCMgJBvQAAA8gLBuIi0AIQgwjSABi0IAAgOIAAgfQgBiSgQgyQgUgsgXg9IgFgOQgUgzgVg9QgXhHgOhDIgEgYQgRhPgWhdIgahmIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgCBLQgDBGABBRIABCEIABAZQABAsAEAdQAGBFgECeIAAAcIgFCvQAAA8AHBhQADBQgLAXQgUAKi0gLQgqjEghjSIgDgYQgRhsgKhoIgFhLIgBgpQAAgwAFgjQAGgmABgpIABggIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgEQAAhRABivg");
	this.shape_451.setTransform(791.325,335.3701);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#000000").s().p("AkjOBQgqjEghjSIgDgYQgRhsgKhoIgFhLIgBgpQAAgwAFgjQAGgmABgpIABggIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgEIABkAICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIACAdQgBAVADAdIAAABIAYEEIgDA2IgCAiQgKCMgJBvQAAA8gLBuIi0AIQgwjSABi0IAAgOIAAgfQgBiSgQgyQgUgsgXg9IgFgOQgUgzgVg9QgXhHgOhDIgEgYQgRhPgWhdIgahmIgIggIgShFIgIBnIAAABIgIBmIgFBBQgFArgCBLQgDBGABBRIABCEIABAZQABAsAEAdQAGBFgECeIAAAcIgFCvQAAA8AHBhQADBQgLAXQgKAFgrAAQgzAAhggGg");
	this.shape_452.setTransform(791.325,335.3701);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmyssICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIABAdQAAAVADAdQgBAAABABQAKB0AOCQIgDA2IgCAiQgKCMgJBvQgBA8gLBuIi0AIQgwjSACi0IAAgOIAAgfQgBiSgQgyQgUgsgXg9IgGgOQgTgzgVg9QgXhHgOhDIgEgYQgRhPgWhdIgahmIgIggQgLgqgHgbIgIBnQgBABABAAIgIBmIgFBBQgFArgCBLQgDBGABBRIABCEIABAZIAEBJQAHBFgECeIAAAcIgFCvQAAA8AHBhQADBQgMAXQgUAKi0gLQgpjEghjSIgDgYQgRhsgKhoQgDgngCgkIgBgpQAAgwAFgjQAGgmABgqIABgfIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgEQAAhRABivg");
	this.shape_453.setTransform(791.325,335.3701);

	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.f("#000000").s().p("AkkOBQgpjEghjSIgDgYQgRhsgKhoQgDgngCgkIgBgpQAAgwAFgjQAGgmABgqIABgfIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgEIABkAICWAAQApAABdgLQBTgKBPgPIAPgDIAIgBQCHgeBBgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIABAdQAAAVADAdIAAABIAYEEIgDA2IgCAiQgKCMgJBvQgBA8gLBuIi0AIQgwjSACi0IAAgOIAAgfQgBiSgQgyQgUgsgXg9IgGgOQgTgzgVg9QgXhHgOhDIgEgYQgRhPgWhdIgahmIgIggIgShFIgIBnIAAABIgIBmIgFBBQgFArgCBLQgDBGABBRIABCEIABAZIAEBJQAHBFgECeIAAAcIgFCvQAAA8AHBhQADBQgMAXQgJAFgsAAQgyAAhhgGg");
	this.shape_454.setTransform(791.325,335.3701);

	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmyssICWAAQApAABdgLQBTgKBPgPIAQgDIAHgBQCHgeBBgUIAaARQBmBOgSCcQAABJAIBWIANCBIAHBJIAIBLIAcDDIABAdQAAAVACAdQAAAAAAABQAKB0AOCQIgDA2IgCAiQgKCMgJBvQAAA8gLBuIi1AIQgvjSABi0IAAgOIAAgfQgBiSgQgyQgUgsgXg9IgFgOQgUg0gUg8QgXhHgOhDIgFgYQgQhPgXhdIgahmIgIggQgLgqgHgbIgIBnQgBABAAAAIgHBmIgFBBQgFArgCBLQgDBGABBRIABCEIABAZQABAsADAdQAHBFgECeIgBAcIgECvQAAA8AHBhQADBQgMAXQgUAKi0gLQgpjEghjSIgDgYQgRhsgKhoIgFhLIgBgpQAAgwAFgjQAGgmABgqIABgfIgDhdQgGhpgNhiIgLhQQgLhTgCgmIAAgEQAAhRABivg");
	this.shape_455.setTransform(791.3,335.3826);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#000000").s().p("AkkOBQgpjEghjSIgDgYQgQhsgKhoIgGhLIgBgpQAAgwAGgjQAFgmABgqIABgfIgDhdQgGhpgNhiIgLhQQgLhTgBgmIAAgEIAAkAICWAAQAqAABcgLQBUgKBOgPIAQgDIAHgBQCHgeBBgUIAaARQBmBOgTCcQAABJAJBWIANCBIAGBJIAJBLIAbDDIABAdQAAAVADAdIAAABIAXEEIgCA2IgCAiQgKCMgJBvQgBA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQAAiSgQgyQgUgsgXg9IgGgOQgTg0gUg8QgYhHgOhDIgEgYQgQhPgXhdIgZhmIgJggIgShFIgIBnIAAABIgIBmIgFBBQgFArgBBLQgEBGABBRIABCEIABAZQABAsADAdQAIBFgFCeIgBAcIgDCvQgBA8AHBhQADBQgLAXQgKAFgsAAQgyAAhhgGg");
	this.shape_456.setTransform(791.3,335.3826);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Amss2QBaACA8ACQAqACBagJQBSgIBPgOIAPgDIAIgBQCHgeBBgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIABAdQAAAVADAdQgBAAABABQAKB0ANCQIgCA2IgDAiQgJCMgJBvQgBA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQAAiSgQgyQgUgsgYg+IgFgNQgTg0gVg8QgXhHgOhDIgEgYQgRhPgXhdQgOg4gQgtIgGghQgLgqgJgcQgGAwgHA6QAAAAAAAAIgLBmIgIBBQgGArgFBKQgFBGgDBRIgECEIAAAZQAAAsACAdQAEBGgKCdIgCAcIgLCvQgCA8ADBgQAABRgMAXQgVAJizgSQgijFgZjTIgCgYQgNhugGhoIgChKIABgpQABgwAHgjQAHgmACgqIACgfQADgtgCgwQgChpgJhjIgIhQQgIhTAAgnIAAgDQADhSAGitg");
	this.shape_457.setTransform(791.05,335.275);

	this.shape_458 = new cjs.Shape();
	this.shape_458.graphics.f("#000000").s().p("AldN6QgijFgYjTIgDgYQgMhugHhoIgChKIABgpQABgwAHgjQAHgmACgqIACgfQADgtgBgwQgDhpgJhjIgIhQQgHhTgBgnIAAgDIAKj/ICVAEQAqACBbgJQBRgIBPgOIAPgDIAHgBQCHgeBCgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIABAdQAAAVACAdIAAABIAYEEIgCA2IgDAiQgJCMgKBvQAAA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQgBiSgPgyQgVgsgXg+IgFgNQgTg0gVg8QgXhHgOhDIgFgYQgQhPgXhdQgOg4gQgtIgGghQgLgqgIgcIgOBqIAAAAIgLBmIgIBBQgGArgFBKQgEBGgEBRIgDCEIgBAZQAAAsACAdQAEBGgKCdIgCAcIgKCvQgDA8ADBgQAABRgMAXQgHADgYAAQgxAAh4gMg");
	this.shape_458.setTransform(791.05,335.275);

	this.shape_459 = new cjs.Shape();
	this.shape_459.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Amas/ICWAJQApADBZgGQBQgGBOgOIAPgDIAIgBQCHgeBBgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIABAdQAAAVADAdQgBAAABABQAKB0ANCQIgCA2IgDAiQgJCMgJBvQgBA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQAAiSgQgyQgUgsgYg+IgFgNQgTg0gVg8QgXhIgOhCIgEgYQgRhQgXhcQgNg4gWgtQgEgQAAgRQgJgrgLgbQgJAxgJA5QgBABABAAIgPBlIgLBBQgHArgIBJQgIBGgGBSIgJCDIgBAZQgCAsABAdQACBGgQCdIgDAbIgRCvQgFA8gBBgQgDBRgNAWQgVAIiygZQgbjGgQjTIgCgZQgIhugChoIAAhKIACgpQADgwAIgiQAJglAEgrIADgfQAEgtABgwQABhpgFhjIgEhQQgFhUABgmQAAgCAAgBQAGhSAMisg");
	this.shape_459.setTransform(789.725,335.097);

	this.shape_460 = new cjs.Shape();
	this.shape_460.graphics.f("#000000").s().p("AmLNxQgbjGgQjTIgCgZQgIhugChoIAAhKIACgpQADgwAIgiQAJglAEgrIADgfQAEgtABgwQABhpgFhjIgEhQQgFhUABgmIAAgDIASj+ICWAJQApADBZgGQBQgGBOgOIAPgDIAIgBQCHgeBBgUIAZARQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDDIABAdQAAAVADAdIAAABIAXEEIgCA2IgDAiQgJCMgJBvQgBA8gLBuIi0AIQgwjSACi0IgBgOIAAgfQAAiSgQgyQgUgsgYg+IgFgNQgTg0gVg8QgXhIgOhCIgEgYQgRhQgXhcQgNg4gWgtQgEgQAAgRQgJgrgLgbQgJAxgJA5IAAABIgPBlIgLBBQgHArgIBJQgIBGgGBSIgJCDIgBAZQgCAsABAdQACBGgQCdIgDAbIgRCvQgFA8gBBgQgDBRgNAWQgFACgOAAQgtAAiHgTg");
	this.shape_460.setTransform(789.725,335.097);

	this.shape_461 = new cjs.Shape();
	this.shape_461.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AmEtIICWAOQBSAJDKgZIAPgDIAIgCQCHgeBBgTIAZAQQBmBOgSCcQAABJAJBXIAMCAIAHBJIAJBLIAbDDIABAeQAAAUADAdQgBABABABQAKBzANCQIgCA2IgDAjQgJCLgJBvQgBA8gLBuIi0AIQgwjSACi0IgBgNIAAggQAAiRgQgzQgUgsgYg9IgFgOQgTgzgVg8QgXhIgOhDIgEgXQgRhQgXhdQgOg4gagsQgEgQADgSQgKgqgMgdQgMAzgLA5QAAABAAAAIgTBlIgNBAQgJAqgLBKQgKBFgJBRIgOCDIgCAZIgEBJQAABGgXCcIgDAcIgYCtQgIA8gEBhQgGBQgOAWQgVAHixggQgUjHgIjUIgBgYQgEhuAChoIADhLIAEgoQAFgwAJgiQAKglAGgqIAEgfIAIhdQAGhpgChjIgBhQQgChTADgnIAAgEQAJhRARirg");
	this.shape_461.setTransform(787.9442,334.8212);

	this.shape_462 = new cjs.Shape();
	this.shape_462.graphics.f("#000000").s().p("Am0NnQgUjHgIjUIgBgYQgEhuAChoIADhLIAEgoQAFgwAJgiQAKglAGgqIAEgfIAIhdQAGhpgChjIgBhQQgChTADgnIAAgEQAJhRARirICWAOQBSAJDKgZIAPgDIAIgCQCHgeBBgTIAZAQQBmBOgSCcQAABJAJBXIAMCAIAHBJIAJBLIAbDDIABAeQAAAUADAdIAAACIAXEDIgCA2IgDAjQgJCLgJBvQgBA8gLBuIi0AIQgwjSACi0IgBgNIAAggQAAiRgQgzQgUgsgYg9IgFgOQgTgzgVg8QgXhIgOhDIgEgXQgRhQgXhdQgOg4gagsQgEgQADgSQgKgqgMgdQgMAzgLA5IAAABIgTBlIgNBAQgJAqgLBKQgKBFgJBRIgOCDIgCAZIgEBJQAABGgXCcIgDAcIgYCtQgIA8gEBhQgGBQgOAWQgEABgKAAQgpAAiPgag");
	this.shape_462.setTransform(787.9442,334.8212);

	this.shape_463 = new cjs.Shape();
	this.shape_463.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AlrtPICVATQBSAMDFgWIAQgDIAHgCQCHgeBBgTIAaAQQBmBOgSCcQAABJAIBXIANCAIAHBJIAIBLIAcDDIABAdQAAAVACAdQAAABAAABQAKBzAOCQIgDA2IgCAjQgKCLgJBvQAAA8gLBuIi1AIQgvjSABi0IAAgOIAAgfQgBiRgQgzQgUgsgXg9IgFgOQgUgzgUg8QgXhIgOhDIgFgYQgQhPgYhdQgOg4gfgrQgDgRAEgSQgIgrgOgdQgPA1gNA5IgBAAIgXBkIgPBAQgKAqgOBJQgMBFgNBRIgTCCIgDAYQgFAtgBAcQgEBFgcCcIgEAcIgfCsQgKA8gHBgQgJBQgPAVQgVAHixgmQgLjIgBjUIAAgZQAAhuAGhoIAGhKIAGgpQAHgvAKgiQALgjAIgrIAFgfQAIgtAEgvQAKhpABhjIAChQQABhTAEgnQABgCAAgBQAMhRAXiqg");
	this.shape_463.setTransform(785.975,334.4288);

	this.shape_464 = new cjs.Shape();
	this.shape_464.graphics.f("#000000").s().p("AncNdQgLjIgBjUIAAgZQAAhuAGhoIAGhKIAGgpQAHgvAKgiQALgjAIgrIAFgfQAIgtAEgvQAKhpABhjIAChQQABhTAEgnIABgDQAMhRAXiqICVATQBSAMDFgWIAQgDIAHgCQCHgeBBgTIAaAQQBmBOgSCcQAABJAIBXIANCAIAHBJIAIBLIAcDDIABAdQAAAVACAdIAAACIAYEDIgDA2IgCAjQgKCLgJBvQAAA8gLBuIi1AIQgvjSABi0IAAgOIAAgfQgBiRgQgzQgUgsgXg9IgFgOQgUgzgUg8QgXhIgOhDIgFgYQgQhPgYhdQgOg4gfgrQgDgRAEgSQgIgrgOgdQgPA1gNA5IgBAAIgXBkIgPBAQgKAqgOBJQgMBFgNBRIgTCCIgDAYQgFAtgBAcQgEBFgcCcIgEAcIgfCsQgKA8gHBgQgJBQgPAVIgKABQgmAAiWggg");
	this.shape_464.setTransform(785.975,334.4288);

	this.shape_465 = new cjs.Shape();
	this.shape_465.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AlOtUQBYAOA8AKQBRANDCgSIAPgDIAIgCQCHgeBBgTIAZAQQBmBOgSCcQAABJAJBXIAMCAIAHBJIAJBLIAbDDIABAdQAAAVADAdQgBABABABQAKBzANCQIgCA2IgDAjQgJCLgJBvQgBA8gLBuIi0AIQgwjSACi0IAAgOIgBgfQAAiRgQgzQgUgsgYg9IgFgOQgTgzgVg9QgXhHgOhDIgEgYQgRhPgXhdQgOg5glgqQgEgRAHgSQgIgrgOgeQgTA2gPA4QgBABABAAIgbBjIgRA/QgNAqgQBIQgPBFgPBQIgYCBIgEAZQgHArgCAdQgHBFghCbIgGAbIglCsQgMA7gLBfQgNBQgPAVQgWAGiugtQgEjIAHjUIABgZQAEhuAKhoIAJhJIAHgpQAJgvALghQANgkAJgqIAHgeQAJgtAGgvQANhoAGhjIAFhQQAEhUAGgmQAAgCAAgBQAQhRAcing");
	this.shape_465.setTransform(783.6054,333.9353);

	this.shape_466 = new cjs.Shape();
	this.shape_466.graphics.f("#000000").s().p("An+NRQgEjIAHjUIABgZQAEhuAKhoIAJhJIAHgpQAJgvALghQANgkAJgqIAHgeQAJgtAGgvQANhoAGhjIAFhQQAEhUAGgmIAAgDQAQhRAcinICUAYQBRANDCgSIAPgDIAIgCQCHgeBBgTIAZAQQBmBOgSCcQAABJAJBXIAMCAIAHBJIAJBLIAbDDIABAdQAAAVADAdIAAACIAXEDIgCA2IgDAjQgJCLgJBvQgBA8gLBuIi0AIQgwjSACi0IAAgOIgBgfQAAiRgQgzQgUgsgYg9IgFgOQgTgzgVg9QgXhHgOhDIgEgYQgRhPgXhdQgOg5glgqQgEgRAHgSQgIgrgOgeQgTA2gPA4IAAABIgbBjIgRA/QgNAqgQBIQgPBFgPBQIgYCBIgEAZQgHArgCAdQgHBFghCbIgGAbIglCsQgMA7gLBfQgNBQgPAVIgHAAQgjAAiagng");
	this.shape_466.setTransform(783.6054,333.9353);

	this.shape_467 = new cjs.Shape();
	this.shape_467.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AkttZICTAdQBRAQC+gPIAQgDIAHgCQCHgeBBgTIAaAQQBmBOgSCcQAABJAIBWIANCBIAHBJIAIBLIAcDDIABAdQAAAVACAdQAAAAAAABQAKB1AOCPIgDA2IgCAiQgKCMgJBvQAAA8gLBuIi1AIQgvjSABi0IAAgOIAAgfQgBiRgQgzQgUgsgXg9IgFgOQgUgzgUg9QgXhHgOhDIgFgYQgQhPgYhdQgOg4gqgrQgDgRAJgTQgIgrgQgeQgVA3gSA4QgBAAABABIgfBhIgUA/QgNApgTBIQgTBDgSBQIgcCAIgFAZQgIArgEAdQgJBFgnCZIgHAbIgsCqQgOA6gPBgQgPBPgQAUQgWAFitgzQAEjJAPjTIACgYQAJhuANhoIAMhJIAIgoQAKgvANggQAPgkAKgpIAIgfQALgsAIgvQARhoAKhiIAHhQQAIhUAHglQAAgCAAgBQAThQAhimg");
	this.shape_467.setTransform(780.8,333.3471);

	this.shape_468 = new cjs.Shape();
	this.shape_468.graphics.f("#000000").s().p("AocNEQAEjJAPjTIACgYQAJhuANhoIAMhJIAIgoQALgvANggQAOgkALgpIAHgfQALgsAIgvQARhoAKhiIAHhQQAIhUAHglIAAgDQAThQAiimICSAdQBSAQC9gPIAQgDIAHgCQCHgeBBgTIAaAQQBmBOgTCcQAABJAJBWIANCBIAGBJIAJBLIAbDDIABAdQAAAVADAdIAAABIAXEEIgCA2IgCAiQgKCMgJBvQgBA8gLBuIi0AIQgwjSACi0IAAgOIgBgfQAAiRgQgzQgUgsgXg9IgGgOQgTgzgUg9QgYhHgOhDIgEgYQgQhPgYhdQgOg4grgrQgDgRAKgTQgIgrgQgeQgVA3gSA4IAAABIgfBhIgUA/QgOApgSBIQgSBDgSBQIgdCAIgFAZQgIArgEAdQgJBFgoCZIgGAbIgrCqQgOA6gQBgQgPBPgQAUIgFAAQggAAiegug");
	this.shape_468.setTransform(780.8,333.3471);

	this.shape_469 = new cjs.Shape();
	this.shape_469.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AkLtcICTAhQBRATC5gMIAPgDIAIgCQCHgeBBgTIAZAQQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDCIABAeQAAAVADAdQgBAAABABQAKB0ANCQIgCA2IgDAiQgJCMgJBvQgBA8gLBuIi0AIQgwjSACi0IAAgOIgBgfQAAiRgQgzQgUgsgYg9IgFgOQgTgzgVg+QgXhGgOhDIgEgYQgRhPgXhdQgOg4gwgrQgDgRAMgTQgHgrgSgfQgaA4gSA3IgBABIgiBgIgWA+QgQAogVBIQgVBDgVBPIgiB/IgGAYQgJArgFAdQgLBEguCXIgIAbIgyCoQgQA6gTBfQgRBPgSATQgWAEiqg6QALjIAXjTIADgYQAMhtAShnQAIgnAHgiQAEgVAGgSQAMgvAOgfQAPgjANgqIAJgeQAMgsAJguQAWhoANhhIALhQQAKhTAJglIABgEQAVhOAmikg");
	this.shape_469.setTransform(777.95,332.6379);

	this.shape_470 = new cjs.Shape();
	this.shape_470.graphics.f("#000000").s().p("Ao4M1QALjIAXjTIAEgYQALhtAThnIAOhJQAEgVAGgSQAMgvAOgfQAPgjANgqIAJgeQAMgsAJguQAXhoANhhIAKhQQAKhTAJglIABgEQAVhOAnikICSAhQBRATC5gMIAPgDIAHgCQCHgeBCgTIAZAQQBmBOgSCcQAABJAJBWIAMCBIAHBJIAJBLIAbDCIABAeQAAAVACAdIAAABIAYEEIgCA2IgDAiQgJCMgKBvQAAA8gLBuIi0AIQgwjSACi0IAAgOIgBgfQgBiRgPgzQgVgsgXg9IgFgOQgTgzgVg+QgXhGgOhDIgFgYQgQhPgYhdQgOg4gvgrQgDgRALgTQgGgrgSgfQgaA4gTA3IAAABIgiBgIgWA+QgQAogVBIQgVBDgVBPIghB/IgGAYIgPBIQgLBEguCXIgIAbIgxCoQgRA6gSBfQgTBPgQATIgEAAQgeAAifg2g");
	this.shape_470.setTransform(777.95,332.6379);

	this.shape_471 = new cjs.Shape();
	this.shape_471.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AjothQBXAXA6APQBPAVC1gJIAQgDIAIgBQCHgeBBgUIAZARQBmBOgSCbQAABJAJBXIAMCBIAHBIIAJBMIAbDBIABAfQAAAUADAdQgBABABABQAKBzANCQIgCA2IgDAjQgJCLgJBwQgBA8gLBuIi0AIQgwjTACi0IAAgNIgBggQAAiRgQgyQgUgsgYg+IgFgNQgUg1gUg8QgXhGgOhEIgFgXQgQhQgYhdQgNg4g2grQgBgRAMgTQgGgsgTgfQgdA6gWA2QgBAAABAAIglBfIgYA9QgRAogZBGQgXBCgYBPIgmB9IgHAYQgMArgFAcQgOBFg0CVIgIAaIg5CnQgSA5gWBeQgVBOgSASQgWAEiohAQASjIAgjSIADgYQAShtAVhmQAHgmAKgiIALgnQAOguAPgfQARgjAOgoIAKgeQAOgsALguQAahmARhhIANhPQAOhTAKglIABgDQAYhOAsiig");
	this.shape_471.setTransform(775.15,332.075);

	this.shape_472 = new cjs.Shape();
	this.shape_472.graphics.f("#000000").s().p("AFQHfIAAgNIgBggQgBiRgPgyQgVgsgXg+IgFgNQgTg1gVg8QgXhGgOhEIgFgXQgQhQgYhdQgOg4g0grQgDgRAOgTQgHgsgTgfQgdA6gWA2IAAAAIglBfIgYA9QgRAogYBGQgXBCgZBPIgmB9IgHAYQgMArgFAcQgOBFg0CVIgIAaIg5CnQgSA5gWBeQgVBOgSASQgWAEiohAQATjIAfjSIADgYQAShtAVhmQAHgmAKgiIAMgnQANguAQgfQAQgjAOgoIAKgeQAOgsALguQAahmARhhIANhPQAOhTAKglIABgDQAYhOAsiiICRAmQBPAVC2gJIAPgDIAHgBQCHgeBCgUIAZARQBmBOgSCbQAABJAJBXIAMCBIAHBIIAJBMIAbDBIABAfQAAAUACAdIAAACIAYEDIgCA2IgDAjQgJCLgKBwQAAA8gLBuIi0AIQgwjTACi0g");
	this.shape_472.setTransform(775.15,332.075);

	this.shape_473 = new cjs.Shape();
	this.shape_473.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AjGtoQBWAaA6ARQBOAYCxgHIAQgDIAHgBQCHgeBBgUIAaARQBmBOgSCbQAABJAIBXIANCBIAHBIIAIBLIAcDCIABAfQAAAUACAdQAAABAAABQAKBzAOCQIgDA2IgCAjQgKCLgJBwQAAA8gLBtIi1AJQgvjTABi0IAAgNIAAggQgBiRgQgyQgUgtgXg9IgFgNQgUg1gUg8QgXhGgOhEIgFgXQgQhQgYhdQgOg4g6gsQgCgRAQgTQgGgrgUggQgiA6gXA1QgBAAAAABIgoBeIgbA7QgSAngbBGQgaBBgbBNIgrB8IgHAYQgOArgGAbQgRBEg5CTIgKAaIg+CkQgUA5gaBdQgYBNgTASQgWADimhHQAajHAojQIAEgYQAVhsAahlIAThIIANgnQAQgsAQgfQASgjAQgnIALgeQAQgqANguQAdhlAVhhIAQhOQARhTALgkQAAgCABgBQAbhNAxigg");
	this.shape_473.setTransform(772.375,331.775);

	this.shape_474 = new cjs.Shape();
	this.shape_474.graphics.f("#000000").s().p("AFrHiIAAgNIAAggQgBiRgQgyQgUgtgXg9IgFgNQgUg1gUg8QgXhGgOhEIgFgXQgQhQgYhdQgOg4g6gsQgCgRAQgTQgGgrgUggQgiA6gXA1IgBABIgoBeIgbA7QgSAngbBGQgaBBgbBNIgrB8IgHAYQgOArgGAbQgRBEg5CTIgKAaIg+CkQgUA5gaBdQgYBNgTASQgWADimhHQAajHAojQIAEgYQAVhsAahlIAThIIANgnQAQgsAQgfQASgjAQgnIALgeQAQgqANguQAdhlAVhhIAQhOQARhTALgkIABgDQAbhNAxigICQArQBOAYCxgHIAQgDIAHgBQCHgeBBgUIAaARQBmBOgSCbQAABJAIBXIANCBIAHBIIAIBLIAcDCIABAfQAAAUACAdIAAACIAYEDIgDA2IgCAjQgKCLgJBwQAAA8gLBtIi1AJQgvjTABi0g");
	this.shape_474.setTransform(772.375,331.775);

	this.shape_475 = new cjs.Shape();
	this.shape_475.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AjOtwQBWAaA6ARQBOAYC6gDIAQgCIAHgBQCJgVBAgRQANAIAMAKQBiBSgWCYQgCBJAGBTQAGBBAKA8IAJBJIALBMQARBqANBYIACAeQAAAVADAcQAAAAAAABQAMB0ATCPIgBA2IgCAiQgGCMgGBvQABA8gIBvIi0ANQg1jSgDi0IgBgNIgBgfQgFiSgRgyQgVgsgZg9IgFgNQgVgzgWg+QgYhGgPhCIgFgXQgShQgahbQgQg3g+hDQgBgRANgTQgEgsgPgfQgiA6gXA1QgBAAAAABIgoBeIgbA7QgSAngbBGQgaBBgbBNIgrB8IgHAYQgOArgGAbQgRBEg5CTIgKAaIg+CkQgUA5gaBdQgYBNgTASQgWADimhHQAajHAojQIAEgYQAVhsAahlIAThIIANgnQAQgsAQgfQASgjAQgnIALgeQAQgqANguQAdhlAVhhIAQhOQARhTALgkQAAgCABgBQAbhNAxigg");
	this.shape_475.setTransform(773.175,332.575);

	this.shape_476 = new cjs.Shape();
	this.shape_476.graphics.f("#000000").s().p("AF3HrIgBgNIgBgfQgFiSgRgyQgVgsgZg9IgFgNQgVgzgWg+QgYhGgPhCIgFgXQgShQgahbQgQg3g+hDQgBgRANgTQgEgsgPgfQgiA6gXA1IgBABIgoBeIgbA7QgSAngbBGQgaBBgbBNIgrB8IgHAYQgOArgGAbQgRBEg5CTIgKAaIg+CkQgUA5gaBdQgYBNgTASQgWADimhHQAajHAojQIAEgYQAVhsAahlIAThIIANgnQAQgsAQgfQASgjAQgnIALgeQAQgqANguQAdhlAVhhIAQhOQARhTALgkIABgDQAbhNAxigICQArQBOAYC6gDIAQgCIAHgBQCJgVBAgRQANAIAMAKQBiBSgWCYQgCBJAGBTQAGBBAKA8IAJBJIALBMQARBqANBYIACAeQAAAVADAcIAAABQAMB0ATCPIgBA2IgCAiIgMD7QABA8gIBvIi0ANQg1jSgDi0g");
	this.shape_476.setTransform(773.175,332.575);

	this.shape_477 = new cjs.Shape();
	this.shape_477.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AjWt4QBXAaA5ARQBOAYDEABIAQgBIAHAAQCKgMA/gOIAYATQBeBWgaCUQgEBJAEBQQAGBBANA5IALBIIANBMQATBqAPBYIACAfQABAUADAcQgBABABABQAPBzAWCOIABA1IgBAjQgCCMgDBwQACA8gFBuIizASQg7jQgIi0IgBgNIgCgfQgIiRgTgyQgXgsgag9IgGgNQgWgzgWg+QgahGgPhBIgGgXQgUhOgdhaQgIgbglgwQgdgpgJgdQAAgRALgUQgDgsgKgeQghA6gYA1QAAAAAAABIgpBeIgaA7QgTAngbBGQgZBBgcBNIgqB9IgIAXQgOArgGAbQgRBEg5CUIgKAZIg+ClQgUA4gaBeQgYBNgTASQgVACinhGQAajHAojRIAEgYQAVhsAahlIAUhIIAMgnQAQgsARgfQARgjAQgnIALgeQAQgqANguQAdhlAVhhIAQhOQARhTALgkQAAgCABgBQAbhNAxigg");
	this.shape_477.setTransform(773.95,333.35);

	this.shape_478 = new cjs.Shape();
	this.shape_478.graphics.f("#000000").s().p("AGBH1IAAgNIgCggQgIiQgTgyQgYgsgag9IgFgNQgXgzgVg+QgahFgQhBIgFgYQgUhOgdhZQgIgcgmgwQgcgpgJgdQgBgRAMgUQgEgrgJgfQghA6gYA1IgBABIgnBeIgbA8QgTAmgaBGQgaBCgbBMIgsB8IgHAYQgNArgHAcQgRBDg4CUIgKAaIg/CkQgUA4gaBdQgYBOgSARQgXADimhHQAbjGAnjRIAFgYQAVhsAZhlIAThIIAOgnQAQgsAPgfQASgjAQgnIALgeQAQgqANguQAehlAUhhIAQhOQARhTALgkIACgDQAahNAxifICQAqQBOAYDEABIAQgBIAHAAQCKgMA/gOIAXATQBfBWgaCUQgEBJAEBQQAGBBANA5IAKBJIAOBLQATBqAOBYIADAfIADAxIAAABQAPBzAXCNIAAA2IgBAjQgCCMgCBvQACA8gFBvIi0ARQg6jPgJi0g");
	this.shape_478.setTransform(773.95,333.35);

	this.shape_479 = new cjs.Shape();
	this.shape_479.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AjguAQBXAaA5ARQBPAYDMAHIARAAIAHAAQCKgDA9gLIAXAUQBaBbgeCPQgFBJABBNQAGBAAQA3IANBHIAPBNQAWBpAQBZIACAfQACAUADAbQAAABAAABQASBzAaCMIACA2IAAAjQACCLAABwQAEA8gCBuIizAXQhBjOgMi0IgCgNIgCgfQgNiRgUgxQgYgtgcg7IgGgNQgXgzgXg+QgbhGgQg/IgGgYQgWhOgghXQgJgcgng7QgegzgJgfQAAgSAJgUQgCgsgEgdQghA6gYA1QAAAAAAABIgoBeIgbA7QgTAogaBFQgaBCgbBNIgrB8IgIAXQgNArgHAcQgRBDg4CUIgKAaIg/CkQgUA4gaBeQgYBNgSASQgWACimhGQAajHAnjRIAFgYQAVhsAZhlIAUhHIANgnQAQgsAQggQASgjAPgnIALgdQAQgrANguQAehlAUhhIAQhOQAShTAKgkQABgCABgBQAbhNAwigg");
	this.shape_479.setTransform(774.9333,334.15);

	this.shape_480 = new cjs.Shape();
	this.shape_480.graphics.f("#000000").s().p("AGKH/IgCgNIgCggQgNiRgUgwQgYgtgcg7IgGgNQgXgzgXg/QgbhFgQhAIgGgWQgWhPgghXQgJgcgng7QgegzgJggQAAgRAJgUQgCgsgEgdQghA6gYA1IAAABIgoBeIgbA8QgTAmgaBGQgaBCgbBMIgrB8IgIAYQgNArgHAcQgRBDg4CUIgKAaIg/CkQgUA4gaBdQgYBOgSARQgWADimhHQAajGAnjRIAFgYQAVhsAZhlIAUhIIANgnQAQgsAQgfQASgjAPgnIALgeQAQgqANguQAehlAUhhIAQhOQAShTAKgkIACgDQAbhNAwifICQAqQBPAYDMAHIARAAIAHABQCKgDA9gMIAXAVQBaBageCPQgFBJABBNQAGBAAQA2IANBIIAPBNQAWBpAQBZIACAfIAFAvIAAABQASBzAaCNIACA2IAAAjIACD6QAEA9gCBuIizAXQhBjOgMi0g");
	this.shape_480.setTransform(774.9333,334.15);

	this.shape_481 = new cjs.Shape();
	this.shape_481.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AjtuHQBXAaA6ARQBDAUDhAQIAQABIAHABQCLAIA7gJIAWAVQBVBfghCKQgHBJgBBKQAGBAATAyIAPBIIARBNQAYBpARBZIADAfQACAUADAaQAAABABABQAUBzAeCKIAEA2IABAjQAFCLADBwQAGA8AABuIiyAbQhGjMgRizIgCgNIgDgfQgQiRgWgwQgagtgdg7IgGgNQgYgygYg/QgdhEgRg/IgGgXQgXhOgjhVQgKgbgphIQggg8gIgkQAAgRAHgVQAAgsACgbQgiA6gWA2QgBAAAAAAIgpBeIgbA8QgSAngbBFQgaBCgbBNIgrB8IgHAXQgOArgGAcQgSBDg4CUIgKAaIg/CkQgUA4gaBeQgYBNgSASQgWACimhGQAajHAojRIAEgYQAVhsAZhlIAUhHIANgmQAQgtAQggQASgiAPgoIALgdQAQgrANguQAehlAUhhIAQhOQAShSALglQAAgBABgCQAbhNAwifg");
	this.shape_481.setTransform(776.2,334.925);

	this.shape_482 = new cjs.Shape();
	this.shape_482.graphics.f("#000000").s().p("AGNIJIgBgNIgDgfQgQiRgWgwQgbgtgcg7IgGgNQgZgygYg/QgchEgRg/IgGgXQgYhOgihVQgLgbgohIQggg8gJgkQABgRAHgVQAAgsABgbQghA6gWA2IgBAAIgpBeIgbA8QgTAngaBFQgaBCgbBNIgrB8IgHAXQgOArgHAcQgRBDg4CUIgKAaIg/CkQgTA4gbBeQgYBNgSASQgWACimhGQAajHAojRIAEgYQAVhsAZhlIAUhHIANgmQAQgtAQggQASgiAPgoIAMgdQAQgrANguQAdhlAUhhIAQhOQAShSAKglIACgDQAbhNAxifICQArQBDAUDhAQIAQABIAHABQCLAIA7gJIAVAVQBWBfghCKQgIBJgBBKQAHBAATAyIAPBIIARBNQAYBpARBZIADAfIAFAuIAAACQAVBzAeCKIADA2IABAjQAGCLADBwQAFA8ABBuIiyAbQhGjMgSizg");
	this.shape_482.setTransform(776.2,334.925);

	this.shape_483 = new cjs.Shape();
	this.shape_483.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Aj5uPQBXAaA5ARQAoAMBfALQBWAKBRALIAQACIAHACQCJARA5gGQAMAKAJAMQBRBjgkCFQgJBIgEBHQAGBBAXAuIAQBHQAIAkAMApQAaBpASBaIAEAeQABAUAFAaQgBABABABQAWBxAjCJIAFA3IACAiQAJCMAGBvQAHA8AEBuIiyAgQhLjKgWizIgCgNIgEgfQgUiQgXgwQgcgsgeg7IgHgNQgYgxgahAQgdhEgSg9IgHgXQgahNgkhTQgLgbgqhVQghhGgIgnQAAgRAGgWQABgsAHgYQghA6gXA1QAAAAAAABIgqBeIgbA7QgSAngbBGQgZBBgcBNIgqB8IgIAYQgOArgGAbQgRBEg5CTIgKAaIg+CkQgUA5gaBdQgYBNgTASQgVADinhHQAbjHAnjQIAEgYQAVhsAahlIAThIIANgmQAQgtARgfQARgjAQgnIALgeQAQgqANguQAdhlAVhhIAQhOQARhTALgkQAAgCABgBQAbhNAxigg");
	this.shape_483.setTransform(777.45,335.675);

	this.shape_484 = new cjs.Shape();
	this.shape_484.graphics.f("#000000").s().p("AGRITIgDgNIgDgfQgViQgWgwQgcgsgeg7IgHgNQgYgxgahAQgdhEgTg9IgHgXQgZhNglhTQgKgbgqhVQghhGgJgnQAAgRAHgWQABgsAHgYQghA6gXA1IgBABIgoBeIgbA7QgTAngaBGQgaBBgbBNIgsB8IgHAYQgNArgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgXADimhHQAbjHAnjQIAFgYQAVhsAZhlIAThIIAOgmQAQgtAPgfQASgjAQgnIALgeQAQgqANguQAehlAUhhIAQhOQARhTALgkIACgDQAahNAxigICQArQAoAMBeALICoAVIAQACIAGACQCKARA5gGQALAKAJAMQBRBjgkCFQgIBIgEBHQAFBBAXAuIARBHQAHAkAMApQAbBpASBaIADAeQACAUAEAaIAAACQAXBxAjCJIAFA3IACAiIAPD7QAHA8ADBuIixAgQhLjKgWizg");
	this.shape_484.setTransform(777.45,335.675);

	this.shape_485 = new cjs.Shape();
	this.shape_485.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AAdpEQghA5gXA1QAAAAAAAAIgpBeIgbA8QgTAngaBGQgaBBgbBNIgrB8IgIAYQgNArgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgWADimhHQAajHAnjQIAFgYQAVhsAZhlIAUhIIANgmQAQgtAQgfQASgjAPgoIALgdQAQgqANgvQAehlAUhhIAQhOQAShSAKgkQABgCABgCQAbhMAwigQBXAaA5ARQAoAMBkALQBZANBSAQIAPADIAHACQCIAbA2gDQAMALAIAMQBLBmgmB/QgLBIgFBFQAFBAAaArIATBGQAIAkANAqQAdBoATBaIAFAfQABAUAFAZQAAABAAABQAZBxAnCHIAGA2IADAjQANCLAJBvQAJA7AGBvIiwAkQhRjIgbiyIgCgNIgFgfQgYiPgYgvQgegtgfg5IgHgNQgagxgahAQgfhFgSg7IgIgWQgbhNgnhRQhijaACgdIAEgoQAEgqAMgWgAAdpGIAAAC");
	this.shape_485.setTransform(778.625,336.4);

	this.shape_486 = new cjs.Shape();
	this.shape_486.graphics.f("#000000").s().p("AGTIdIgCgNIgFgfQgYiQgYgvQgegsgfg5IgHgNQgagxgahAQgfhFgSg7IgIgXQgbhMgnhRQhijZACgeIAEgoQAEgqAMgWIAAgBIAAABQghA5gXA1IAAAAIgpBeIgbA8QgTAngaBFQgaBCgbBNIgrB8IgIAXQgNAsgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgWADimhHQAajHAnjQIAFgYQAVhtAZhkIAUhIIANgmQAQgtAQggQASgiAPgnIALgeQAQgrANgtQAehmAUhgIAQhPQAShSAKgkIACgEQAbhNAwifICQArQAoAMBkAMQBZAMBSAQIAPADIAHACQCIAbA2gDQAMAKAIANQBLBmgmB/QgLBIgFBFQAFBAAaArIATBGQAIAkANAqQAdBoATBaIAFAfQABAUAFAZIAAABQAZByAnCHIAGA2IADAjQANCLAJBvQAJA7AGBuIiwAlQhRjIgbiyg");
	this.shape_486.setTransform(778.625,336.4);

	this.shape_487 = new cjs.Shape();
	this.shape_487.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AACowQgWArgRAoQgBAAAAABIgpBeIgbA7QgSAngbBGQgaBBgbBNIgrB8IgHAYQgOArgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgWADimhHQAajHAojQIAEgYQAVhsAZhlIAUhIIANgmQAQgtAQgfQASgjAPgnIALgeQAQgqANguQAehlAUhhIAQhOQAShTALgkQAAgCABgBQAbhNAwigQBXAaA6ARQAnAMBpAOQBdAOBRAUIAQAFIAGACQCGAmA0gBIASAYQBFBpgnB6QgNBIgIBBQAGA/AdAoIAUBGQAJAjAPAqQAfBoAVBbIAEAeQADAUAEAZQAAAAABABQAbBxArCFIAIA2IAEAjQAQCLAMBuQAKA7AJBuIivAqQhWjGgfixIgDgOIgGgeQgciPgZguQgfgsghg6IgHgMQgbgwgchBQgfhEgTg6IgJgWQgchMgqhPQgMgagrhwQgihagGgtIADgpQACgTADgPQAGgSALgK");
	this.shape_487.setTransform(779.7,337.075);

	this.shape_488 = new cjs.Shape();
	this.shape_488.graphics.f("#000000").s().p("AGVInIgCgOIgHgeQgbiPgZguQgggsggg6IgHgMQgbgwgchBQgghEgSg6IgJgWQgchMgqhPQgMgagrhwQgihagGgtIADgpQACgTADgPQAGgSAKgKQgKAKgGASQgWArgRAoIgBABIgpBeIgbA7QgTAngaBGQgaBBgbBNIgrB8IgHAYQgOArgHAbQgRBEg4CTIgKAaIg/CkQgTA5gbBdQgYBNgSASQgWADimhHQAajHAojQIAEgYQAVhsAZhlIAUhIIANgmQAQgtAQgfQASgjAPgnIAMgeQAQgqANguQAdhlAUhhIAQhOQAShTAKgkIACgDQAbhNAxigICQArQAnAMBpAOQBdAOBRAUIAQAFIAGACQCFAmA0gBIATAYQBFBpgnB6QgNBIgJBBQAHA/AcAoIAVBGQAJAjAOAqQAfBoAWBbIAEAeIAHAtIAAABQAcBxArCFIAIA2IADAjIAcD5QALA7AJBuIivAqQhWjGggixg");
	this.shape_488.setTransform(779.7,337.075);

	this.shape_489 = new cjs.Shape();
	this.shape_489.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AgToeQgQAegNAdQAAAAAAABIgpBeIgbA7QgTAngaBGQgaBBgbBNIgrB8IgIAYQgNArgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgWADimhHQAajHAnjQIAFgYQAVhsAZhlIAUhIIANgmQAQgtAQgfQASgjAPgnIALgeQAQgqANguQAehlAUhhIAQhOQAShTAKgkQABgCABgBQAbhNAwigQBXAaA5ARQAoAMBtAPQBgARBRAZIAPAGIAHADQCCAwAxAAIARAZQBABtgpB0QgOBIgLA+QAGA/AgAjIAWBFIAaBOQAhBmAWBcIAGAeQACAVAFAXQAAABABABQAdBwAvCEIAJA1IAFAiQAUCLAPBuQAMA7AMBuIiuAuQhbjEgkiwIgEgNIgGgfQggiOgagtQghgsgig4IgHgNQgdgwgchAQgghEgVg4IgIgXQgfhLgrhNQgNgagrh9QgghkgGgwQABgRAAgZQAAgDABgDQAHgmAUgOQgOAagNAag");
	this.shape_489.setTransform(780.725,337.675);

	this.shape_490 = new cjs.Shape();
	this.shape_490.graphics.f("#000000").s().p("AGXIwIgEgNIgGgfQggiOgagtQghgsgig4IgHgNQgdgwgchAQgghEgVg4IgIgXQgfhLgrhNQgNgagrh9QgghkgGgwQABgRAAgZIABgGIAbg0QgUAOgHAmQgQAegNAdIAAABIgpBeIgbA7QgTAngaBGQgaBBgbBNIgrB8IgIAYQgNArgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgWADimhHQAajHAnjQIAFgYQAVhsAZhlIAUhIIANgmQAQgtAQgfQASgjAPgnIALgeQAQgqANguQAehlAUhhIAQhOQAShTAKgkIACgDQAbhNAwigICQArQAoAMBtAPQBgARBRAZIAPAGIAHADQCCAwAxAAIARAZQBABtgpB0IgZCGQAGA/AgAjIAWBFIAaBOQAhBmAWBcIAGAeQACAVAFAXIABACQAdBwAvCEIAJA1IAFAiIAjD5QAMA7AMBuIiuAuQhbjEgkiwg");
	this.shape_490.setTransform(780.725,337.675);

	this.shape_491 = new cjs.Shape();
	this.shape_491.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AgjoXQgMAYgKAXQgBAAAAAAIgpBeIgbA8QgSAngbBFQgaBCgbBNIgrB8IgHAXQgOArgGAcQgRBDg5CUIgKAaIg+CkQgUA5gaBdQgYBNgTASQgWADimhHQAajHAojRIAEgXQAVhtAahlIAThHIANgmQAQgtAQggQASgiAQgoIALgdQAQgrANguQAdhlAVhhIAQhOQARhSALglQAAgBABgCQAbhNAxifQBWAaA6ARQAnALByASQBjATBQAeIAPAHIAGAEQB+A4AvADIAQAZQA6BvgpBwQgRBHgNA7QAGA+AiAgIAZBFQALAjARArQAkBlAXBcIAGAeQADAVAFAXQgBABABAAQAhBvAyCCIALA2IAFAiQAYCKASBuQANA6AQBtIitAzQhhjBgpivIgDgNIgHgeQgkiOgbgtQgjgrgjg4IgIgMQgdgugehDQghhCgVg4IgJgWQgghLguhKQgOgagpiKQgfhugGgzQACgNgBgTQAAgFgBgGQAIgrAcgLQgTAhgQAgg");
	this.shape_491.setTransform(781.675,338.2);

	this.shape_492 = new cjs.Shape();
	this.shape_492.graphics.f("#000000").s().p("AGXI5IgDgNIgHgeQgkiOgbgtQgjgrgjg4IgIgMQgdgugehDQghhCgVg4IgJgWQgghLguhKQgOgagpiKQgfhtgGg0QACgNgBgTQAQggATggQgcAKgIArIABALIgWAvIgBAAIgpBeIgbA8QgSAngbBFQgaBCgbBNIgrB8IgHAXQgOAsgGAbQgRBEg5CTIgKAaIg+CkQgUA5gaBdQgYBNgTASQgWADimhHQAajHAojQIAEgYQAVhtAahkIAThIIANgmQAQgtAQggQASgiAQgnIALgeQAQgrANgtQAdhmAVhgIAQhPQARhSALgkIABgEQAbhNAxifICQArQAnAMByARQBjATBQAfIAPAGIAGAEQB+A5AvACIAQAZQA6BvgpBwIgeCCQAGA/AiAgIAZBEQALAkARAqQAkBlAXBdIAGAdQADAVAFAXIAAABQAhBvAyCDIALA1IAFAiQAYCJASBuQANA7AQBuIitAyQhhjBgpivg");
	this.shape_492.setTransform(781.675,338.2);

	this.shape_493 = new cjs.Shape();
	this.shape_493.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AgwoTQgKAUgIASQAAAAAAABIgpBeIgbA7QgTAngaBGQgaBCgbBNIgrB8IgIAXQgNArgHAcQgRBDg5CUIgKAaIg+CkQgUA4gaBeQgYBNgTASQgWACimhGQAajHAojRIAEgYQAVhsAahlIAThHIANgmQAQgtAQggQASgjAQgnIALgdQAQgrANguQAdhlAVhhIAQhOQAShTAKgkQAAgCACgBQAahNAxigQBXAaA5ARQAoAMB2AUQBlAWBQAiIAOAIIAGAEQB5BCAtAEIAOAZQA1BygrBrQgSBGgQA4QAGA+AmAcIAaBEQAMAkATAqQAlBlAZBdIAHAeQADATAFAXQAAABABABQAiBuA3CAIAMA1IAGAiQAcCJAUBtQAQA6ASBtIisA4Qhli/guiuIgEgNIgIgeQgniMgdgsQgkgrgkg3IgIgMQgfgvgehBQgjhDgVg3IgKgVQgihKgwhIQgOgZgmiXQgfh4gFg2QABgIAAgMQgBgLgBgOQAJgpAggHQgWAmgRAjg");
	this.shape_493.setTransform(782.55,338.65);

	this.shape_494 = new cjs.Shape();
	this.shape_494.graphics.f("#000000").s().p("AGYJBIgEgNIgIgeQgoiMgcgtQgkgrglg3IgIgLQgegvgfhCQgihCgWg3IgKgVQghhKgwhIQgPgZgmiXQgeh4gFg2QABgIAAgMQARgjAWgmQggAHgKApIADAZIgSAmIgBABIgoBeIgbA8QgTAmgaBGQgaBCgbBMIgsB8IgHAYQgNArgHAcQgRBDg4CUIgKAaIg/CkQgUA4gaBdQgYBOgSARQgXADimhHQAbjGAnjRIAFgYQAVhsAZhlIAThIIAOgmQAQgtAPgfQASgjAQgnIALgeQAQgqANguQAehlAUhhIAQhOQARhTALgkIACgDQAahNAxifICQAqQAoAMB2AUQBlAWBQAiIAOAIIAFAFQB6BBAtADIAOAaQA1BygrBrQgSBGgQA4QAGA/AmAbIAaBEQAMAjATArQAlBkAZBdIAGAfQADATAGAXIAAACQAjBuA2B/IANA2IAGAiQAcCJAUBtQAPA6ASBtIisA4Qhki/guiug");
	this.shape_494.setTransform(782.55,338.65);

	this.shape_495 = new cjs.Shape();
	this.shape_495.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("Ag8oOQgHAPgHAPQAAAAAAABIgpBeIgbA7QgTAngaBGQgaBBgcBNIgqB8IgIAYQgOArgGAbQgRBEg5CTIgKAaIg+CkQgUA5gaBdQgYBNgTASQgWADimhHQAajHAojQIAEgYQAVhsAahlIAThHIANgnQAQgtAQgfQASgjAQgnIALgeQAQgqANguQAdhlAVhhIAQhOQARhTALgkQAAgCACgBQAahNAxigQBXAaA5ARQAoAMB6AXQBoAYBOAnIANAJIAGAEQB1BKApAFQAJANAFANQAuBzgqBnQgUBGgSA0QAFA+ApAYIAcBDIAhBOQAoBkAaBdIAHAeQADAUAGAWQAAAAAAABQAmBuA6B9IANA1IAIAiQAfCIAXBtQARA6AVBsIiqA8Qhri8gyitIgEgMIgJgeQgriLgegsQgmgrglg2IgIgLQgggugghCQgkhCgVg2IgKgUQgjhKgzhFQgPgZgjijQgdiAgEg6QABgEAAgEQABgPgEgXQALgpAjgCQgYAqgTAng");
	this.shape_495.setTransform(783.35,338.975);

	this.shape_496 = new cjs.Shape();
	this.shape_496.graphics.f("#000000").s().p("AGYJIIgEgMIgJgeQgriLgegsQgmgrgmg2IgIgLQgfgugghCQgkhCgVg2IgKgUQgkhKgyhFQgPgZgkijQgdiAgDg6IABgIQATgnAYgqQgkACgLApQAFAXgBAPIgOAeIgBABIgoBeIgbA7QgTAngaBGQgaBBgbBNIgsB8IgHAYQgNArgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgXADimhHQAbjHAnjQIAFgYQAVhsAZhlIAThHIAOgnQAQgtAPgfQASgjAQgnIALgeQAQgqANguQAehlAUhhIAQhOQARhTALgkIACgDQAahNAxigICQArQAoAMB6AXQBoAYBOAnIANAJIAGAEQB0BKAqAFQAIANAGANQAuBzgrBnQgTBGgTA0QAGA+ApAYIAcBDIAhBOQAoBkAaBdIAHAeQADAUAFAWIABABQAlBuA7B9IANA1IAHAiIA3D1QARA6AUBsIiqA8Qhqi8gyitg");
	this.shape_496.setTransform(783.35,338.975);

	this.shape_497 = new cjs.Shape();
	this.shape_497.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AhIoHQgFAKgFALQAAAAAAAAIgpBeIgbA8QgTAngaBFQgaBCgbBNIgrB8IgIAXQgNArgHAcQgRBDg4CUIgKAaIg/CkQgUA5gaBdQgYBNgSASQgWADimhHQAajHAnjRIAFgXQAVhtAZhlIAUhGIANgnQAQgtAQggQASgiAPgoIALgdQAQgrANguQAehlAUhhIAQhOQAShSAKglQABgBABgCQAbhNAwifQBXAaA5ARQAoALB+AaQBpAbBNArIANAKIAFAEQBwBSAnAFIAMAbQAqB1gsBiQgVBGgVAxQAGA9AsAUIAdBDIAkBNQAqBjAbBeIAIAeQAEATAFAWQAAAAABACQAnBtA+B6IAPA1IAIAhQAjCIAaBsQASA5AYBsIioBAQhwi4g2isIgFgMIgJgeQgviKgfgrQgogqgmg1IgJgMQgggtghhDQgmhBgWg0IgKgWQglhHg0hDQgPgZghiuQgaiDgDg9QAAgDAAgCQADgRgHgeQAMgoAnABQgbAvgUAsg");
	this.shape_497.setTransform(784.125,339.2);

	this.shape_498 = new cjs.Shape();
	this.shape_498.graphics.f("#000000").s().p("AGYJPIgFgMIgJgfQgviJgfgrQgogqgmg1IgJgMQgggtghhDQgmhBgWg0IgKgVQglhIg0hDQgPgZghiuQgaiDgDg9QAUgsAbguQgngCgMAoQAHAfgDAQIAAAFIgKAVIAAAAIgpBeIgbA8QgTAngaBFQgaBCgbBNIgrB8IgIAXQgNAsgHAbQgRBEg4CTIgKAaIg/CkQgUA5gaBdQgYBNgSASQgWADimhHQAajHAnjQIAFgYQAVhtAZhkIAUhHIANgnQAQgtAQggQASgiAPgnIALgeQAQgrANgtQAehmAUhgIAQhPQAShSAKgkIACgEQAbhNAwifICQArQAoALB+AaQBpAbBNArIANAKIAFAEQBwBTAnAEIAMAbQAqB1gsBiQgVBGgVAxQAGA9AsAUIAdBDIAkBNQAqBkAbBeIAIAdIAJApIABACQAnBtA+B6IAPA0IAIAiIA9D0QASA5AYBsIioBAQhwi5g2irg");
	this.shape_498.setTransform(784.125,339.2);

	this.shape_499 = new cjs.Shape();
	this.shape_499.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1).p("AhSoCQgEAIgDAHQAAAAAAAAIgqBeIgaA8QgTAngaBFQgaBCgcBNIgqB8IgIAXQgOArgGAcQgRBDg5CUIgKAaIg+CkQgUA4gaBeQgYBNgTASQgWACimhGQAajHAojRIAEgYQAVhsAahlIAThGIANgnQAQgtAQggQASgiAQgoIALgdQAQgrANguQAdhlAVhhIAQhOQARhSALglQAAgBACgCQAahNAxifQBXAaA5ARQAoALCBAdQBrAdBLAvIAMALIAFAFQBrBYAlAGIALAcQAkB1grBfQgYBFgXAtQAGA9AuARIAgBBIAmBOQAsBhAdBfIAIAdQAEAVAGAUQgBAAABABQAqBsBCB4IAQA0IAJAiQAmCGAdBsQAUA5AbBrIinBEQh0i1g7iqIgFgNIgLgdQgyiJgggpQgpgqgog0IgJgMQghgsgjhDQgmhBgWgzIgLgVQgnhGg1hBQgQgYgfi5QgViBgDhAQgBgIAAgHQAEgQgIggQANgoAqAGQgdAygVAvg");
	this.shape_499.setTransform(784.85,339.325);

	this.shape_500 = new cjs.Shape();
	this.shape_500.graphics.f("#000000").s().p("AGYJVIgGgNIgKgdQgyiJgggpQgpgqgog0IgJgMQghgsgjhDQgmhBgXgzIgLgVQgnhGg0hBQgRgYgei5QgViBgEhAQAWgvAdgyQgqgGgNAoQAIAggEAQIAAAPIgGAPIgBAAIgoBeIgbA8QgTAngaBFQgaBCgbBNIgsB8IgHAXQgNArgHAcQgRBDg4CUIgKAaIg/CkQgUA4gaBeQgYBNgSASQgXACimhGQAbjHAnjRIAFgYQAVhsAZhlIAThGIAOgnQAQgtAPggQASgiAQgoIALgdQAQgrANguQAehlAUhhIAQhOQARhSALglIACgDQAahNAxifICQArQAnALCBAdQBsAdBKAvIANALIAFAFQBrBYAlAGIAKAcQAlB1grBfQgZBFgXAtQAGA9AvARIAgBBIAmBOQAsBhAcBfIAIAdIAKApIABABQAqBsBBB4IARA0IAJAiIBDDyQAUA5AbBrIinBEQh1i1g6iqg");
	this.shape_500.setTransform(784.85,339.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_382},{t:this.shape_381}]}).to({state:[{t:this.shape_384},{t:this.shape_383}]},1).to({state:[{t:this.shape_386},{t:this.shape_385}]},1).to({state:[{t:this.shape_388},{t:this.shape_387}]},1).to({state:[{t:this.shape_390},{t:this.shape_389}]},1).to({state:[{t:this.shape_392},{t:this.shape_391}]},1).to({state:[{t:this.shape_394},{t:this.shape_393}]},1).to({state:[{t:this.shape_396},{t:this.shape_395}]},1).to({state:[{t:this.shape_398},{t:this.shape_397}]},1).to({state:[{t:this.shape_400},{t:this.shape_399}]},1).to({state:[{t:this.shape_402},{t:this.shape_401}]},1).to({state:[{t:this.shape_404},{t:this.shape_403}]},1).to({state:[{t:this.shape_406},{t:this.shape_405}]},1).to({state:[{t:this.shape_408},{t:this.shape_407}]},1).to({state:[{t:this.shape_410},{t:this.shape_409}]},1).to({state:[{t:this.shape_412},{t:this.shape_411}]},1).to({state:[{t:this.shape_414},{t:this.shape_413}]},1).to({state:[{t:this.shape_416},{t:this.shape_415}]},1).to({state:[{t:this.shape_418},{t:this.shape_417}]},1).to({state:[{t:this.shape_420},{t:this.shape_419}]},1).to({state:[{t:this.shape_422},{t:this.shape_421}]},1).to({state:[{t:this.shape_424},{t:this.shape_423}]},1).to({state:[{t:this.shape_426},{t:this.shape_425}]},1).to({state:[{t:this.shape_428},{t:this.shape_427}]},1).to({state:[{t:this.shape_430},{t:this.shape_429}]},1).to({state:[{t:this.shape_432},{t:this.shape_431}]},1).to({state:[{t:this.shape_434},{t:this.shape_433}]},1).to({state:[{t:this.shape_436},{t:this.shape_435}]},1).to({state:[{t:this.shape_438},{t:this.shape_437}]},1).to({state:[{t:this.shape_440},{t:this.shape_439}]},1).to({state:[{t:this.shape_442},{t:this.shape_441}]},1).to({state:[{t:this.shape_444},{t:this.shape_443}]},1).to({state:[{t:this.shape_446},{t:this.shape_445}]},1).to({state:[{t:this.shape_448},{t:this.shape_447}]},1).to({state:[{t:this.shape_450},{t:this.shape_449}]},1).to({state:[{t:this.shape_452},{t:this.shape_451}]},1).to({state:[{t:this.shape_454},{t:this.shape_453}]},1).to({state:[{t:this.shape_456},{t:this.shape_455}]},1).to({state:[{t:this.shape_458},{t:this.shape_457}]},1).to({state:[{t:this.shape_460},{t:this.shape_459}]},1).to({state:[{t:this.shape_462},{t:this.shape_461}]},1).to({state:[{t:this.shape_464},{t:this.shape_463}]},1).to({state:[{t:this.shape_466},{t:this.shape_465}]},1).to({state:[{t:this.shape_468},{t:this.shape_467}]},1).to({state:[{t:this.shape_470},{t:this.shape_469}]},1).to({state:[{t:this.shape_472},{t:this.shape_471}]},1).to({state:[{t:this.shape_474},{t:this.shape_473}]},1).to({state:[{t:this.shape_476},{t:this.shape_475}]},1).to({state:[{t:this.shape_478},{t:this.shape_477}]},1).to({state:[{t:this.shape_480},{t:this.shape_479}]},1).to({state:[{t:this.shape_482},{t:this.shape_481}]},1).to({state:[{t:this.shape_484},{t:this.shape_483}]},1).to({state:[{t:this.shape_486},{t:this.shape_485}]},1).to({state:[{t:this.shape_488},{t:this.shape_487}]},1).to({state:[{t:this.shape_490},{t:this.shape_489}]},1).to({state:[{t:this.shape_492},{t:this.shape_491}]},1).to({state:[{t:this.shape_494},{t:this.shape_493}]},1).to({state:[{t:this.shape_496},{t:this.shape_495}]},1).to({state:[{t:this.shape_498},{t:this.shape_497}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).to({state:[{t:this.shape_500},{t:this.shape_499}]},1).wait(1));

	// Каркас_левая_нога
	this.ikNode_154 = new lib.Символ61();
	this.ikNode_154.name = "ikNode_154";
	this.ikNode_154.setTransform(827.8,408.65,1,1,-0.0009,0,0,11.5,0);

	this.ikNode_155 = new lib.Символ62();
	this.ikNode_155.name = "ikNode_155";
	this.ikNode_155.setTransform(825.15,434.85,1,1,-0.0009,0,0,13.2,9.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.ikNode_155,p:{y:434.85,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.65,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]}).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:434.9,rotation:-0.0009,x:825.15,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:408.7,rotation:-0.0009,x:827.8,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:435.85,rotation:-1.5845,x:827.9,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:409.65,rotation:-1.5845,x:829.85,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:436.8,rotation:-3.171,x:830.7,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:410.55,rotation:-3.171,x:831.95,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:437.75,rotation:-4.7583,x:833.55,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:411.45,rotation:-4.7583,x:833.95,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:438.75,rotation:-6.3447,x:836.3,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:412.4,rotation:-6.3447,x:836.1,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:439.5,rotation:-7.9318,x:839.1,scaleX:0.9999,scaleY:0.9999,regY:9.3}},{t:this.ikNode_154,p:{y:413.3,rotation:-7.9318,x:838.2,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:440.4,rotation:-9.5187,x:841.95,scaleX:1,scaleY:1,regY:9.3}},{t:this.ikNode_154,p:{y:414.25,rotation:-9.5187,x:840.2,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:441.35,rotation:-11.105,x:844.7,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:415.15,rotation:-11.105,x:842.35,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:442.25,rotation:-12.6919,x:847.5,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:416,rotation:-12.6919,x:844.3,scaleX:1,scaleY:1,regY:-0.1}}]},1).to({state:[{t:this.ikNode_155,p:{y:443.1,rotation:-14.2788,x:850.3,scaleX:1,scaleY:1,regY:9.4}},{t:this.ikNode_154,p:{y:417.05,rotation:-14.2788,x:846.45,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:444,rotation:-15.8653,x:853.2,scaleX:1,scaleY:1,regY:9.5}},{t:this.ikNode_154,p:{y:417.95,rotation:-15.8653,x:848.5,scaleX:1,scaleY:1,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:444.7,rotation:-17.4517,x:855.85,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:418.9,rotation:-17.4517,x:850.55,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:445.5,rotation:-19.0388,x:858.65,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:419.85,rotation:-19.0388,x:852.6,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.25,rotation:-20.6255,x:861.45,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.8,rotation:-20.6255,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.25,rotation:-20.6255,x:861.45,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.8,rotation:-20.6255,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.2,rotation:-20.6252,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.75,rotation:-20.6252,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.2,rotation:-20.6252,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.75,rotation:-20.6252,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.2,rotation:-20.6252,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.75,rotation:-20.6252,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.2,rotation:-20.6252,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.75,rotation:-20.6252,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.2,rotation:-20.6252,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.75,rotation:-20.6252,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.2,rotation:-20.6252,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.75,rotation:-20.6252,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6252,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6252,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.5,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.45,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.45,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.45,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.15,rotation:-20.6244,x:861.45,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.7,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).to({state:[{t:this.ikNode_155,p:{y:446.1,rotation:-20.6244,x:861.45,scaleX:0.9999,scaleY:0.9999,regY:9.4}},{t:this.ikNode_154,p:{y:420.7,rotation:-20.6244,x:854.65,scaleX:0.9999,scaleY:0.9999,regY:0}}]},1).wait(1));

	// каркас_правая_нога
	this.ikNode_143 = new lib.Символ53();
	this.ikNode_143.name = "ikNode_143";
	this.ikNode_143.setTransform(772,447.95,1,1,0,0,0,36.3,12.1);

	this.ikNode_142 = new lib.Символ52();
	this.ikNode_142.name = "ikNode_142";
	this.ikNode_142.setTransform(772.6,420.4,1,1,0,0,0,6.5,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.ikNode_142,p:{regX:6.5,regY:0,x:772.6,y:420.4,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.3,regY:12.1,x:772,y:447.95,rotation:0,scaleX:1,scaleY:1}}]}).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:772.75,y:420.55,rotation:0,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:772.15,y:448.1,rotation:0,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:766.8,y:419.35,rotation:1.6536,scaleX:1,scaleY:1}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:765.4,y:446.9,rotation:1.6536,scaleX:1,scaleY:1}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:760.8,y:418.25,rotation:3.3086,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:758.6,y:445.65,rotation:3.3086,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:754.9,y:417,rotation:4.9637,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:751.9,y:444.45,rotation:4.9637,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:748.95,y:415.85,rotation:6.6195,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:745.2,y:443.1,rotation:6.6195,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:743.1,y:414.65,rotation:8.2747,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:738.4,y:441.8,rotation:8.2747,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:737.1,y:413.45,rotation:9.9298,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.1,x:731.65,y:440.45,rotation:9.9298,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:731.1,y:412.3,rotation:11.586,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:725,y:439.2,rotation:11.586,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.6,regY:0.1,x:725.2,y:411.1,rotation:13.2406,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:718.25,y:437.8,rotation:13.2406,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:409.95,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.5,y:436.45,rotation:14.8955,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.3,y:410,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.45,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).to({state:[{t:this.ikNode_142,p:{regX:6.7,regY:0.1,x:719.25,y:409.95,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}},{t:this.ikNode_143,p:{regX:36.4,regY:12.2,x:711.4,y:436.4,rotation:14.8939,scaleX:0.9999,scaleY:0.9999}}]},1).wait(1));

	// Фон
	this.instance = new lib.комната3();
	this.instance.setTransform(0,-31,0.2095,0.2253);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(80));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(138,219,861.9,350);
// library properties:
lib.properties = {
	id: '851F8EBF19644141B94358C592984A06',
	width: 1000,
	height: 500,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/комната3.png", id:"комната3"},
		{src:"images/Кости_atlas_1.png", id:"Кости_atlas_1"}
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
an.compositions['851F8EBF19644141B94358C592984A06'] = {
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