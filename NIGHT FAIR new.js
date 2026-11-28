(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"NIGHT FAIR new_atlas_1", frames: [[0,0,1600,600],[0,602,1600,600],[0,1204,1600,600]]},
		{name:"NIGHT FAIR new_atlas_2", frames: [[802,602,800,600],[0,0,1600,600],[802,1204,800,600],[0,602,800,1200]]},
		{name:"NIGHT FAIR new_atlas_3", frames: [[0,0,800,600],[802,0,800,600],[0,602,800,600],[0,1204,800,600],[802,602,800,600],[802,1204,800,600]]},
		{name:"NIGHT FAIR new_atlas_4", frames: [[1604,0,400,300],[1604,302,400,300],[1604,604,400,300],[1604,906,400,300],[1604,1208,400,300],[1604,1510,400,300],[0,0,800,600],[802,0,800,600],[0,602,800,600],[0,1204,800,600],[802,602,800,600],[802,1204,800,600]]},
		{name:"NIGHT FAIR new_atlas_5", frames: [[0,0,400,300],[402,0,400,300],[804,0,400,300],[1206,0,400,300],[1608,0,400,300],[0,302,400,300],[0,604,400,300],[0,906,400,300],[0,1208,400,300],[0,1510,400,300],[402,302,400,300],[804,302,400,300],[1206,302,400,300],[1608,302,400,300],[402,604,400,300],[402,906,400,300],[402,1208,400,300],[402,1510,400,300],[804,604,400,300],[1206,604,400,300],[1608,604,400,300],[804,906,400,300],[1206,906,400,300],[1608,906,400,300],[804,1208,400,300],[804,1510,400,300],[1206,1208,400,300],[1608,1208,400,300],[1206,1510,400,300],[1608,1510,400,300]]},
		{name:"NIGHT FAIR new_atlas_6", frames: [[0,0,400,300],[402,0,400,300],[804,0,400,300],[1206,0,400,300],[1608,0,400,300],[0,302,400,300],[0,604,400,300],[0,906,400,300],[0,1208,400,300],[0,1510,400,300],[402,302,400,300],[804,302,400,300],[1206,302,400,300],[1608,302,400,300],[402,604,400,300],[402,906,400,300],[402,1208,400,300],[402,1510,400,300],[804,604,400,300],[1206,604,400,300],[1608,604,400,300],[804,906,400,300],[1206,906,400,300],[1608,906,400,300],[804,1208,400,300],[804,1510,400,300],[1206,1208,400,300],[1608,1208,400,300],[1206,1510,400,300],[1608,1510,400,300]]},
		{name:"NIGHT FAIR new_atlas_7", frames: [[1608,302,102,12],[1712,302,102,12],[1816,302,102,12],[0,0,400,300],[402,0,400,300],[804,0,400,300],[1206,0,400,300],[1608,0,400,300],[0,302,400,300],[402,302,400,300],[804,302,400,300],[1206,302,400,300]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.currentSoundStreamInMovieclip;
	this.soundStreamDuration = new Map();
	this.streamSoundSymbolsList = [];

	this.gotoAndPlayForStreamSoundSync = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.gotoAndPlay = function(positionOrLabel){
		this.clearAllSoundStreams();
		var pos = this.timeline.resolve(positionOrLabel);
		if (pos != null) { this.startStreamSoundsForTargetedFrame(pos); }
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		this.clearAllSoundStreams();
		this.startStreamSoundsForTargetedFrame(this.currentFrame);
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
		this.clearAllSoundStreams();
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
		this.clearAllSoundStreams();
	}
	this.startStreamSoundsForTargetedFrame = function(targetFrame){
		for(var index=0; index<this.streamSoundSymbolsList.length; index++){
			if(index <= targetFrame && this.streamSoundSymbolsList[index] != undefined){
				for(var i=0; i<this.streamSoundSymbolsList[index].length; i++){
					var sound = this.streamSoundSymbolsList[index][i];
					if(sound.endFrame > targetFrame){
						var targetPosition = Math.abs((((targetFrame - sound.startFrame)/lib.properties.fps) * 1000));
						var instance = playSound(sound.id);
						var remainingLoop = 0;
						if(sound.offset){
							targetPosition = targetPosition + sound.offset;
						}
						else if(sound.loop > 1){
							var loop = targetPosition /instance.duration;
							remainingLoop = Math.floor(sound.loop - loop);
							if(targetPosition == 0){ remainingLoop -= 1; }
							targetPosition = targetPosition % instance.duration;
						}
						instance.loop = remainingLoop;
						instance.position = Math.round(targetPosition);
						this.InsertIntoSoundStreamData(instance, sound.startFrame, sound.endFrame, sound.loop , sound.offset);
					}
				}
			}
		}
	}
	this.InsertIntoSoundStreamData = function(soundInstance, startIndex, endIndex, loopValue, offsetValue){ 
 		this.soundStreamDuration.set({instance:soundInstance}, {start: startIndex, end:endIndex, loop:loopValue, offset:offsetValue});
	}
	this.clearAllSoundStreams = function(){
		this.soundStreamDuration.forEach(function(value,key){
			key.instance.stop();
		});
 		this.soundStreamDuration.clear();
		this.currentSoundStreamInMovieclip = undefined;
	}
	this.stopSoundStreams = function(currentFrame){
		if(this.soundStreamDuration.size > 0){
			var _this = this;
			this.soundStreamDuration.forEach(function(value,key,arr){
				if((value.end) == currentFrame){
					key.instance.stop();
					if(_this.currentSoundStreamInMovieclip == key) { _this.currentSoundStreamInMovieclip = undefined; }
					arr.delete(key);
				}
			});
		}
	}

	this.computeCurrentSoundStreamInstance = function(currentFrame){
		if(this.currentSoundStreamInMovieclip == undefined){
			var _this = this;
			if(this.soundStreamDuration.size > 0){
				var maxDuration = 0;
				this.soundStreamDuration.forEach(function(value,key){
					if(value.end > maxDuration){
						maxDuration = value.end;
						_this.currentSoundStreamInMovieclip = key;
					}
				});
			}
		}
	}
	this.getDesiredFrame = function(currentFrame, calculatedDesiredFrame){
		for(var frameIndex in this.actionFrames){
			if((frameIndex > currentFrame) && (frameIndex < calculatedDesiredFrame)){
				return frameIndex;
			}
		}
		return calculatedDesiredFrame;
	}

	this.syncStreamSounds = function(){
		this.stopSoundStreams(this.currentFrame);
		this.computeCurrentSoundStreamInstance(this.currentFrame);
		if(this.currentSoundStreamInMovieclip != undefined){
			var soundInstance = this.currentSoundStreamInMovieclip.instance;
			if(soundInstance.position != 0){
				var soundValue = this.soundStreamDuration.get(this.currentSoundStreamInMovieclip);
				var soundPosition = (soundValue.offset?(soundInstance.position - soundValue.offset): soundInstance.position);
				var calculatedDesiredFrame = (soundValue.start)+((soundPosition/1000) * lib.properties.fps);
				if(soundValue.loop > 1){
					calculatedDesiredFrame +=(((((soundValue.loop - soundInstance.loop -1)*soundInstance.duration)) / 1000) * lib.properties.fps);
				}
				calculatedDesiredFrame = Math.floor(calculatedDesiredFrame);
				var deltaFrame = calculatedDesiredFrame - this.currentFrame;
				if((deltaFrame >= 0) && this.ignorePause){
					cjs.MovieClip.prototype.play.call(this);
					this.ignorePause = false;
				}
				else if(deltaFrame >= 2){
					this.gotoAndPlayForStreamSoundSync(this.getDesiredFrame(this.currentFrame,calculatedDesiredFrame));
				}
				else if(deltaFrame <= -2){
					cjs.MovieClip.prototype.stop.call(this);
					this.ignorePause = true;
				}
			}
		}
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib._1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib._10 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib._11 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib._12 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib._2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib._3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib._4 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib._5 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib._6 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib._7 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib._8 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib._9 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.bf1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.bf10 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.bf11 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.bf12 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.bf2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.bf3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.bf4 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.bf5 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.bf6 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.bf7 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.bf8 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.bf9 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.body = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.CROWD1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.DOLLpngcopy = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.f1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.f10 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.f11 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.f2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.f3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.f4 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.f5 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.f6 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.f7 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_5"]);
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.f8 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.f9 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.fl1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.fl10 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.fl11 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.fl12 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.fl2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.fl3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.fl4 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.fl5 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.fl6 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.fl7 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.fl8 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.fl9 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.h1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.h10 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.h2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.h3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.h4 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.h5 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.h6 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.h7 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.h8 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.h9 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.head = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.ok1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.ok2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.ok3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.ok4 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.ok5 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_6"]);
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.t1 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.t2 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.t3 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.t4 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.t5 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.t6 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.t7 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.t8 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.t9 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_7"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.Untitled10_20260927183346 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Untitled6_20260928101851 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Untitled6_20260928102136 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Untitled6_20260928102158 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Untitled6_20260928102205 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Untitled7_20260928160849 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Untitled8_20260927180207 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927181728 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927212854 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_3"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927212900 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_3"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927212913 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_3"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927212924 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_3"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927212944 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_3"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927213026 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927213032 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260927213041 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260928110802 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260928110831 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.Untitled9_20260928110837 = function() {
	this.initialize(ss["NIGHT FAIR new_atlas_4"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.Tween3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#323232").ss(4.2,1,1).p("ABNAAQAAAJgXAGQgWAHggAAQgeAAgXgHQgWgGAAgJQAAgIAWgHQAXgGAeAAQAgAAAWAGQAXAHAAAIg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag1APQgXgGABgJQgBgIAXgGQAXgHAeABQAfgBAXAHQAXAGAAAIQAAAJgXAGQgXAHgfAAQgeAAgXgHg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.7,-4.2,19.5,8.5);


(lib.TOP_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled7_20260928160849();
	this.instance.setTransform(400,300,0.5,0.5,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,300);


(lib.TITLE = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled10_20260927183346();
	this.instance.setTransform(0,0,0.3766,0.3766);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,301.3,226);


(lib.RH_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927212900();
	this.instance.setTransform(0,0,0.5013,0.5013);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:5},0).wait(1).to({y:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,401,305.8);


(lib.RH_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927213032();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:5},0).wait(1).to({y:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,305);


(lib.MC_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#323232").ss(6.5,1,1).p("ABAAAQAAAIgTAGQgSAGgbAAQgZAAgTgGQgTgGAAgIQAAgHATgGQATgGAZAAQAbAAASAGQATAGAAAHg");
	this.shape.setTransform(9.275,3.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhAAXQgbgKgBgNQABgNAbgJQAbgKAlAAQAnAAAbAKQAbAJAAANQAAANgbAKQgbAJgnAAQglAAgbgJgAg/AAQABAIASAGQATAGAZAAQAbAAASgGQATgGAAgIQAAgHgTgGQgSgGgbAAQgZAAgTAGQgSAGgBAHIAAAAgAgsAOQgSgGgBgIQABgHASgGQATgGAZAAQAbAAASAGQATAGAAAHQAAAIgTAGQgSAGgbAAQgZAAgTgGgABAAAIAAAAg");
	this.shape_1.setTransform(9.25,3.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.3,-2,19.2,10.5);


(lib.MC_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#323232").ss(4.7,1,1).p("ABGAAQAAAKgVAHQgUAHgdAAQgcAAgVgHQgUgHAAgKQAAgJAUgHQAVgHAcAAQAdAAAUAHQAVAHAAAJg");
	this.shape.setTransform(7,2.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgwARQgVgHAAgKQAAgJAVgHQAUgHAcAAQAdAAAVAHQAUAHAAAJQAAAKgUAHQgVAHgdAAQgcAAgUgHg");
	this.shape_1.setTransform(7,2.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.3,-2.3,18.7,9.5);


(lib.LH_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927212913();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:5},0).wait(1).to({y:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,305);


(lib.LH_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927213041();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:5},0).wait(1).to({y:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,305);


(lib.hf = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.head();
	this.instance.setTransform(0,0,0.925,0.925);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,370,277.5);


(lib.H_NEW = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927213026();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:5},0).wait(1).to({y:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,305);


(lib.H_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CachedBmp_1();
	this.instance.setTransform(253.25,39.7,0.5,0.5);

	this.instance_1 = new lib.Untitled9_20260927212854();
	this.instance_1.setTransform(0,0,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_2();
	this.instance_2.setTransform(253.25,44.7,0.5,0.5);

	this.instance_3 = new lib.CachedBmp_3();
	this.instance_3.setTransform(253.25,39.7,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{y:0}},{t:this.instance}]}).to({state:[{t:this.instance_1,p:{y:5}},{t:this.instance_2}]},1).to({state:[{t:this.instance_1,p:{y:0}},{t:this.instance_3}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,305);


(lib.EYE = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAWAAQAAAUgHANQgGAOgJAAQgIAAgHgOQgGgNAAgUQAAgTAGgNQAHgOAIAAQAJAAAGAOQAHANAAATg");
	this.shape.setTransform(0.9964,5.0006,0.4499,0.8462);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgPAhQgGgOAAgTQAAgTAGgNQAHgOAIAAQAJAAAHAOQAGANAAATQAAATgGAOQgHAOgJAAQgIAAgHgOg");
	this.shape_1.setTransform(0.9964,5.0006,0.4499,0.8462);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AAWAAQAAAUgHANQgGAOgJAAQgIAAgHgOQgGgNAAgUQAAgTAGgNQAHgOAIAAQAJAAAGAOQAHANAAATg");
	this.shape_2.setTransform(44.0964,4.0006,0.4499,0.8462);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgPAhQgGgOAAgTQAAgTAGgNQAHgOAIAAQAJAAAHAOQAGANAAATQAAATgGAOQgHAOgJAAQgIAAgHgOg");
	this.shape_3.setTransform(44.0964,4.0006,0.4499,0.8462);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3,p:{y:4.0006}},{t:this.shape_2,p:{y:4.0006}},{t:this.shape_1,p:{y:5.0006}},{t:this.shape,p:{y:5.0006}}]}).to({state:[{t:this.shape_3,p:{y:9.0006}},{t:this.shape_2,p:{y:9.0006}},{t:this.shape_1,p:{y:10.0006}},{t:this.shape,p:{y:10.0006}}]},1).to({state:[{t:this.shape_3,p:{y:4.0006}},{t:this.shape_2,p:{y:4.0006}},{t:this.shape_1,p:{y:5.0006}},{t:this.shape,p:{y:5.0006}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,47.1,16);


(lib.E_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260928110831();
	this.instance.setTransform(0,0,0.5,0.5);

	this.instance_1 = new lib.Untitled9_20260928110837();
	this.instance_1.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,300);


(lib.doll = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.DOLLpngcopy();
	this.instance.setTransform(0,32,1.0382,0.48,0,0,-4.4212);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,414.1,176);


(lib.crowd = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CROWD1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,300);


(lib.CM_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#323232").ss(4.2,1,1).p("ABNAAQAAAJgXAGQgXAGgfAAQgfAAgWgGQgXgGAAgJQAAgIAXgHQAWgGAfAAQAfAAAXAGQAXAHAAAIg");
	this.shape.setTransform(7.65,2.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag1APQgXgGAAgJQAAgIAXgGQAXgHAeAAQAfAAAXAHQAXAGAAAIQAAAJgXAGQgXAGgfABQgegBgXgGg");
	this.shape_1.setTransform(7.65,2.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#323232").ss(4.2,1,1).p("ABNAAQAAAJgXAGQgXAHgfAAQgfAAgWgHQgXgGAAgJQAAgIAXgHQAWgGAfAAQAfAAAXAGQAXAHAAAIg");
	this.shape_2.setTransform(7.65,7.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Ag1APQgXgGAAgJQAAgIAXgHQAXgFAeAAQAfAAAXAFQAXAHAAAIQAAAJgXAGQgXAHgfgBQgeABgXgHg");
	this.shape_3.setTransform(7.65,7.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_1},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.1,-2.1,19.5,13.5);


(lib.character = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927181728();
	this.instance.setTransform(0,0,0.5566,0.5566);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:-10},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-10,445.3,344);


(lib.C_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#323232").ss(2.5,1,1).p("AGUAAQAACnh2B2Qh3B3inAAQimAAh2h3Qh3h2AAinQAAimB3h2QB2h3CmAAQCnAAB3B3QB2B2AACmg");
	this.shape.setTransform(40.375,40.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AkcEdQh3h2AAinQAAimB3h2QB2h3CmAAQCnAAB3B3QB2B2AACmQAACnh2B2Qh3B3inAAQimAAh2h3g");
	this.shape_1.setTransform(40.375,40.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.2,-1.2,83.2,83.2);


(lib.BTN_PLAY = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("PLAY", "bold 20px 'Gill Sans'");
	this.text.textAlign = "center";
	this.text.lineHeight = 27;
	this.text.lineWidth = 109;
	this.text.parent = this;
	this.text.setTransform(41.55,27.9);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#323232").ss(2.5,1,1).p("AGUAAQAACnh2B2Qh3B3inAAQimAAh2h3Qh3h2AAinQAAimB3h2QB2h3CmAAQCnAAB3B3QB2B2AACmg");
	this.shape.setTransform(40.375,40.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AkcEdQh3h2AAinQAAimB3h2QB2h3CmAAQCnAAB3B3QB2B2AACmQAACnh2B2Qh3B3inAAQimAAh2h3g");
	this.shape_1.setTransform(40.375,40.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCCCCC").s().p("AkcEdQh3h2AAinQAAimB3h2QB2h3CmAAQCnAAB3B3QB2B2AACmQAACnh2B2Qh3B3inAAQimAAh2h3g");
	this.shape_2.setTransform(40.375,40.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#323232").ss(2.5,1,1).p("AGAAAQAACfhwBwQhxBxifAAQieAAhwhxQhxhwAAifQAAieBxhwQBwhxCeAAQCfAABxBxQBwBwAACeg");
	this.shape_3.setTransform(40.475,40.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#666666").s().p("AkOEPQhxhwAAifQAAieBxhwQBwhxCeAAQCfAABxBxQBwBwAACeQAACfhwBwQhxBxifAAQieAAhwhxg");
	this.shape_4.setTransform(40.475,40.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text,p:{scaleX:1,scaleY:1,x:41.55,y:27.9}}]}).to({state:[{t:this.shape_2},{t:this.shape},{t:this.text,p:{scaleX:1,scaleY:1,x:41.55,y:27.9}}]},1).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.text,p:{scaleX:0.9504,scaleY:0.9504,x:41.6103,y:28.4781}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14.9,-1.2,113,83.2);


(lib.bg_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled6_20260928102136();
	this.instance.setTransform(0,0,0.5,0.5);

	this.instance_1 = new lib.Untitled6_20260928101851();
	this.instance_1.setTransform(0,0,0.5,0.5);

	this.instance_2 = new lib.Untitled6_20260928102158();
	this.instance_2.setTransform(0,0,0.5,0.5);

	this.instance_3 = new lib.Untitled6_20260928102205();
	this.instance_3.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance_2}]},1).to({state:[{t:this.instance_1},{t:this.instance_3}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);


(lib.bf = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.body();
	this.instance.setTransform(0,0,0.9067,0.9067);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,362.7,272);


(lib.BB1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927212944();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:5},0).wait(1).to({y:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,305);


(lib.B_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Untitled9_20260927212924();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:5},0).wait(1).to({y:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,305);


// stage content:
(lib.NIGHTFAIRnew = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,94,111,119];
	this.streamSoundSymbolsList[0] = [{id:"capaholiczsfxcarnivalatmosphere402695",startFrame:0,endFrame:143,loop:1,offset:0}];
	this.streamSoundSymbolsList[94] = [{id:"WOAHsfx",startFrame:94,endFrame:111,loop:1,offset:0}];
	this.streamSoundSymbolsList[111] = [{id:"WOAHsfx",startFrame:111,endFrame:112,loop:1,offset:0}];
	// timeline functions:
	this.frame_0 = function() {
		this.clearAllSoundStreams();
		 
		var soundInstance = playSound("capaholiczsfxcarnivalatmosphere402695",0);
		this.InsertIntoSoundStreamData(soundInstance,0,143,1);
	}
	this.frame_94 = function() {
		var soundInstance = playSound("WOAHsfx",0);
		this.InsertIntoSoundStreamData(soundInstance,94,111,1);
	}
	this.frame_111 = function() {
		var soundInstance = playSound("WOAHsfx",0);
		this.InsertIntoSoundStreamData(soundInstance,111,112,1);
	}
	this.frame_119 = function() {
		this.stop();
		
		
		/* Click to Go to Frame and Play
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		this.btn_throw.addEventListener("click", fl_ClickToGoToAndPlayFromFrame.bind(this));
		
		function fl_ClickToGoToAndPlayFromFrame()
		{
			this.gotoAndPlay(131);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(94).call(this.frame_94).wait(17).call(this.frame_111).wait(8).call(this.frame_119).wait(168));

	// Layer_7
	this.instance = new lib.doll("synched",0);
	this.instance.setTransform(321,331,1,1,0,0,0,207,88);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(206).to({_off:false},0).to({x:232,y:237},29).to({_off:true},7).wait(45));

	// head
	this.instance_1 = new lib.hf("synched",0);
	this.instance_1.setTransform(201,148.8,1,1,0,0,0,185,138.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(206).to({_off:false},0).to({y:171.8},29).to({_off:true},7).wait(45));

	// body
	this.instance_2 = new lib.bf("synched",0);
	this.instance_2.setTransform(204.3,159,1,1,0,0,0,181.3,136);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(206).to({_off:false},0).to({_off:true},36).wait(45));

	// Layer_5
	this.instance_3 = new lib.h1();

	this.instance_4 = new lib.h2();

	this.instance_5 = new lib.h3();

	this.instance_6 = new lib.h4();

	this.instance_7 = new lib.h5();

	this.instance_8 = new lib.h6();

	this.instance_9 = new lib.h7();

	this.instance_10 = new lib.h8();

	this.instance_11 = new lib.h9();

	this.instance_12 = new lib.h10();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_3}]},206).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).to({state:[{t:this.instance_8}]},2).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},2).to({state:[{t:this.instance_11}]},2).to({state:[{t:this.instance_12}]},2).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).to({state:[{t:this.instance_8}]},2).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},2).to({state:[{t:this.instance_11}]},2).to({state:[{t:this.instance_12}]},2).to({state:[]},7).wait(45));

	// Layer_6
	this.instance_13 = new lib._1();

	this.instance_14 = new lib._2();

	this.instance_15 = new lib._3();

	this.instance_16 = new lib._4();

	this.instance_17 = new lib._5();

	this.instance_18 = new lib._6();

	this.instance_19 = new lib._7();

	this.instance_20 = new lib._8();

	this.instance_21 = new lib._9();

	this.instance_22 = new lib._10();

	this.instance_23 = new lib._11();

	this.instance_24 = new lib._12();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_13}]},194).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[]},1).wait(81));

	// Layer_3
	this.instance_25 = new lib.t1();

	this.instance_26 = new lib.t2();

	this.instance_27 = new lib.t3();

	this.instance_28 = new lib.t4();

	this.instance_29 = new lib.t5();

	this.instance_30 = new lib.t6();

	this.instance_31 = new lib.t7();

	this.instance_32 = new lib.t8();

	this.instance_33 = new lib.t9();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_25}]},185).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[{t:this.instance_33}]},1).to({state:[]},1).wait(93));

	// Layer_4
	this.instance_34 = new lib.fl1();

	this.instance_35 = new lib.fl2();

	this.instance_36 = new lib.fl3();

	this.instance_37 = new lib.fl4();

	this.instance_38 = new lib.fl5();

	this.instance_39 = new lib.fl6();

	this.instance_40 = new lib.fl7();

	this.instance_41 = new lib.fl8();

	this.instance_42 = new lib.fl9();

	this.instance_43 = new lib.fl10();

	this.instance_44 = new lib.fl11();

	this.instance_45 = new lib.fl12();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_34}]},166).to({state:[{t:this.instance_35}]},1).to({state:[{t:this.instance_36}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_39}]},1).to({state:[{t:this.instance_40}]},4).to({state:[{t:this.instance_41}]},1).to({state:[{t:this.instance_42}]},1).to({state:[{t:this.instance_43}]},1).to({state:[{t:this.instance_44}]},1).to({state:[{t:this.instance_45}]},1).to({state:[]},5).to({state:[]},1).wait(101));

	// Layer_2
	this.instance_46 = new lib.bf1();

	this.instance_47 = new lib.bf2();

	this.instance_48 = new lib.bf3();

	this.instance_49 = new lib.bf4();

	this.instance_50 = new lib.bf5();

	this.instance_51 = new lib.bf6();

	this.instance_52 = new lib.bf7();

	this.instance_53 = new lib.bf8();

	this.instance_54 = new lib.bf9();

	this.instance_55 = new lib.bf10();

	this.instance_56 = new lib.bf11();

	this.instance_57 = new lib.bf12();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_46}]},154).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_48}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_51}]},1).to({state:[{t:this.instance_52}]},1).to({state:[{t:this.instance_53}]},1).to({state:[{t:this.instance_54}]},1).to({state:[{t:this.instance_55}]},1).to({state:[{t:this.instance_56}]},1).to({state:[{t:this.instance_57}]},1).to({state:[]},1).wait(121));

	// Layer_1
	this.instance_58 = new lib.f1();

	this.instance_59 = new lib.f2();

	this.instance_60 = new lib.f3();

	this.instance_61 = new lib.f4();

	this.instance_62 = new lib.f5();

	this.instance_63 = new lib.f6();

	this.instance_64 = new lib.f7();

	this.instance_65 = new lib.f8();

	this.instance_66 = new lib.f9();

	this.instance_67 = new lib.f10();

	this.instance_68 = new lib.f11();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_58}]},143).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_60}]},1).to({state:[{t:this.instance_61}]},1).to({state:[{t:this.instance_62}]},1).to({state:[{t:this.instance_63}]},1).to({state:[{t:this.instance_64}]},1).to({state:[{t:this.instance_65}]},1).to({state:[{t:this.instance_66}]},1).to({state:[{t:this.instance_67}]},1).to({state:[{t:this.instance_68}]},1).to({state:[]},1).wait(133));

	// Layer_9
	this.instance_69 = new lib.ok1();

	this.instance_70 = new lib.ok2();

	this.instance_71 = new lib.ok3();

	this.instance_72 = new lib.ok4();

	this.instance_73 = new lib.ok5();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_69}]},130).to({state:[{t:this.instance_70}]},3).to({state:[{t:this.instance_71}]},2).to({state:[{t:this.instance_72}]},1).to({state:[{t:this.instance_73}]},1).to({state:[]},6).to({state:[]},1).wait(143));

	// BUTTON
	this.btn_throw = new lib.BTN_PLAY();
	this.btn_throw.name = "btn_throw";
	this.btn_throw.setTransform(200.05,150.05,1,1,0,0,0,40.4,40.4);
	this.btn_throw._off = true;
	new cjs.ButtonHelper(this.btn_throw, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_throw).wait(119).to({_off:false},0).to({_off:true},11).wait(157));

	// CIRCLE
	this.instance_74 = new lib.C_1("synched",0);
	this.instance_74.setTransform(200.05,-153.95,1,1,0,0,0,40.4,40.4);
	this.instance_74._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_74).wait(109).to({_off:false},0).to({y:150.05},10).to({_off:true},11).wait(157));

	// TOP
	this.instance_75 = new lib.TOP_1("synched",0);
	this.instance_75.setTransform(200,-154,1,1,0,0,0,200,150);
	this.instance_75._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_75).wait(109).to({_off:false},0).to({y:150},10).to({_off:true},11).wait(157));

	// M_2
	this.instance_76 = new lib.MC_2("synched",0);
	this.instance_76.setTransform(279.8,68.7,1,1,0,0,0,9.2,3.2);
	this.instance_76._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_76).wait(99).to({_off:false},0).to({scaleX:1.4054,scaleY:1.4054},9,cjs.Ease.cubicInOut).to({_off:true},1).wait(178));

	// M_1
	this.instance_77 = new lib.MC_1("synched",0);
	this.instance_77.setTransform(128.55,138.4,1,1,0,0,0,7,2.4);
	this.instance_77._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_77).wait(99).to({_off:false},0).to({regY:2.6,scaleX:1.5375,scaleY:1.5375,x:128.6,y:138.8},9,cjs.Ease.cubicInOut).to({_off:true},1).wait(178));

	// EYES
	this.instance_78 = new lib.E_3("synched",0);
	this.instance_78.setTransform(200,150,1,1,0,0,0,200,150);
	this.instance_78._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_78).wait(99).to({_off:false},0).wait(9).to({startPosition:1},0).to({_off:true},1).wait(178));

	// B_3
	this.instance_79 = new lib.Untitled9_20260928110802();
	this.instance_79.setTransform(0,0,0.5,0.5);
	this.instance_79._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_79).wait(99).to({_off:false},0).wait(9).to({_off:true},1).wait(178));

	// bg_3
	this.instance_80 = new lib.bg_3();
	this.instance_80.setTransform(400,150,1,1,0,0,0,400,150);
	this.instance_80._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_80).wait(64).to({_off:false},0).wait(1).to({scaleX:0.9982,scaleY:0.9982,x:399.6,y:150.25},0).wait(1).to({scaleX:0.9952,scaleY:0.9952,x:399.05,y:150.7},0).wait(1).to({scaleX:1.0487,scaleY:1.0487,x:409.05,y:142.7},0).wait(1).to({scaleX:1.3332,scaleY:1.3332,x:461.75,y:99.95},0).wait(1).to({regX:399.9,regY:149.9,scaleX:1.3079,scaleY:1.3079,x:457,y:103.7},0).wait(9).to({regX:400,regY:150,scaleX:1.308,scaleY:1.308,x:457.25,y:103.85},0).wait(1).to({scaleX:1.3088,scaleY:1.3088,x:458.45,y:103.7},0).wait(1).to({scaleX:1.31,scaleY:1.31,x:460.25,y:103.55},0).wait(1).to({scaleX:1.3113,scaleY:1.3113,x:462.15,y:103.35},0).wait(1).to({scaleX:1.3123,scaleY:1.3123,x:463.75,y:103.2},0).wait(1).to({scaleX:1.3128,scaleY:1.3128,x:464.4,y:103.1},0).wait(1).to({scaleX:1.3115,scaleY:1.3115,x:462.5,y:103.3},0).wait(1).to({scaleX:1.2866,scaleY:1.2866,x:425.6,y:107.05},0).wait(1).to({scaleX:1.1986,scaleY:1.1986,x:294.85,y:120.3},0).wait(1).to({scaleX:1.0343,scaleY:1.0343,x:51,y:144.95},0).wait(1).to({scaleX:0.9743,scaleY:0.9743,x:-38.1,y:153.95},0).wait(1).to({scaleX:0.9809,scaleY:0.9809,x:-28.3,y:152.95},0).wait(1).to({scaleX:0.9932,scaleY:0.9932,x:-9.95,y:151.1},0).wait(1).to({scaleX:1,scaleY:1,x:0,y:150},0).to({_off:true},8).wait(188));

	// M1
	this.instance_81 = new lib.CM_1("synched",0);
	this.instance_81.setTransform(129.95,174.4,1,0.1298,0,150.0044,-29.9992,7.7,2);
	this.instance_81._off = true;

	this.instance_82 = new lib.Tween3("synched",0);
	this.instance_82.setTransform(129.95,174.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_81}]},49).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_82}]},1).to({state:[]},1).to({state:[]},46).wait(177));
	this.timeline.addTween(cjs.Tween.get(this.instance_81).wait(49).to({_off:false},0).wait(1).to({regY:4.7,scaleY:0.1316,skewX:149.6962,skewY:-29.9375,x:129.75,y:174,startPosition:1},0).wait(1).to({scaleY:0.1314,skewX:149.723,skewY:-29.9429,startPosition:2},0).wait(1).to({scaleY:0.131,skewX:149.801,skewY:-29.9585,startPosition:0},0).wait(1).to({scaleY:0.1304,skewX:149.8995,skewY:-29.9782,startPosition:1},0).wait(1).to({scaleY:0.1298,skewX:150.0026,skewY:-29.9988,x:129.8,startPosition:2},0).wait(1).to({scaleY:0.1293,skewX:150.0933,skewY:-30.0169,y:174.05,startPosition:0},0).wait(1).to({scaleY:0.1291,skewX:150.1209,skewY:-30.0225,startPosition:1},0).wait(1).to({scaleY:0.1813,skewX:141.1244,skewY:-28.2233,x:129.65,y:174,startPosition:2},0).wait(1).to({scaleY:0.4893,skewX:88.0383,skewY:-17.6066,x:128.65,y:174.4,startPosition:0},0).wait(1).to({scaleY:0.7235,skewX:47.6549,skewY:-9.5304,x:128.55,y:175.7,startPosition:1},0).wait(1).to({scaleY:0.8668,skewX:22.9606,skewY:-4.5919,x:129.1,y:176.55,startPosition:2},0).wait(1).to({scaleY:0.9528,skewX:8.141,skewY:-1.6281,x:129.6,y:176.95,startPosition:0},0).wait(1).to({scaleY:0.996,skewX:0.6889,skewY:-0.1378,x:129.95,y:177.1,startPosition:1},0).to({_off:true},1).wait(224));

	// H
	this.instance_83 = new lib.H_NEW("synched",0);
	this.instance_83.setTransform(200,190,1,1,0,0,0,200,150);

	this.instance_84 = new lib.Untitled9_20260927213026();
	this.instance_84.setTransform(0,40,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_83}]},49).to({state:[{t:this.instance_84}]},14).to({state:[]},1).wait(223));

	// BODY
	this.instance_85 = new lib.BB1("synched",0);
	this.instance_85.setTransform(200,190,1,1,0,0,0,200,150);
	this.instance_85._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_85).wait(49).to({_off:false},0).wait(14).to({startPosition:0},0).to({_off:true},1).wait(223));

	// RH
	this.instance_86 = new lib.RH_1("synched",0);
	this.instance_86.setTransform(109.8,210.6,1,1,0,0,0,104.8,171.6);
	this.instance_86._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_86).wait(49).to({_off:false},0).wait(1).to({regX:200,regY:152.5,rotation:0.0169,x:205,y:191.5,startPosition:1},0).wait(1).to({rotation:0.0154,x:204.95,startPosition:2},0).wait(1).to({rotation:0.0111,startPosition:0},0).wait(1).to({rotation:0.0057,x:205,y:191.45,startPosition:1},0).wait(1).to({rotation:0.0001,startPosition:2},0).wait(1).to({rotation:-0.0049,x:204.95,y:191.5,startPosition:0},0).wait(1).to({rotation:-0.0064,startPosition:1},0).wait(1).to({rotation:0.4861,x:205.15,y:192.3,startPosition:2},0).wait(1).to({rotation:3.3924,x:205.95,y:197.2,startPosition:0},0).wait(1).to({rotation:5.6033,x:206.4,y:200.9,startPosition:1},0).wait(1).to({rotation:6.9552,x:206.65,y:203.2,startPosition:2},0).wait(1).to({rotation:7.7665,x:206.7,y:204.6,startPosition:0},0).wait(1).to({rotation:8.1745,y:205.3,startPosition:1},0).wait(1).to({regX:104.9,regY:171.7,rotation:8.2122,x:109.85,y:210.75,startPosition:0},0).to({_off:true},1).wait(223));

	// LH
	this.instance_87 = new lib.LH_1("synched",0);
	this.instance_87.setTransform(148.2,208.4,1,1,0,0,0,151.2,168.4);
	this.instance_87._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_87).wait(49).to({_off:false},0).wait(1).to({regX:200,regY:152.5,rotation:-0.1752,x:196.95,y:192.35,startPosition:1},0).wait(1).to({rotation:-0.16,x:197,startPosition:2},0).wait(1).to({rotation:-0.1157,y:192.4,startPosition:0},0).wait(1).to({rotation:-0.0597,y:192.45,startPosition:1},0).wait(1).to({rotation:-0.001,y:192.5,startPosition:2},0).wait(1).to({rotation:0.0505,startPosition:0},0).wait(1).to({rotation:0.0662,x:197.05,y:192.55,startPosition:1},0).wait(1).to({rotation:-5.0484,x:195.4,y:188.25,startPosition:2},0).wait(1).to({rotation:-35.2286,x:178.9,y:167.25,startPosition:0},0).wait(1).to({rotation:-58.1871,x:160.55,y:158.55,startPosition:1},0).wait(1).to({rotation:-72.2262,x:148.05,y:157.05,startPosition:2},0).wait(1).to({rotation:-80.6513,x:140.55,y:157.65,startPosition:0},0).wait(1).to({rotation:-84.888,x:136.85,y:158.4,startPosition:1},0).wait(1).to({regX:151.1,regY:168.4,rotation:-85.2796,x:148.3,y:208.4,startPosition:0},0).to({_off:true},1).wait(223));

	// EYE
	this.instance_88 = new lib.EYE("synched",0);
	this.instance_88.setTransform(275.4,83.2,1,1,0,0,0,22.6,4.5);
	this.instance_88._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_88).wait(49).to({_off:false},0).wait(1).to({regX:22.5,regY:7,x:275.3,y:85.7,startPosition:1},0).wait(1).to({startPosition:2},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:1},0).wait(1).to({startPosition:2},0).wait(1).to({x:275.25,startPosition:0},0).wait(1).to({startPosition:1},0).wait(1).to({x:275.55,startPosition:2},0).wait(1).to({x:277.25,startPosition:0},0).wait(1).to({x:278.55,startPosition:1},0).wait(1).to({x:279.35,startPosition:2},0).wait(1).to({x:279.8,startPosition:0},0).wait(1).to({x:280.05,startPosition:1},0).wait(1).to({regX:22.6,regY:4.5,x:280.2,y:83.2,startPosition:0},0).to({_off:true},1).wait(223));

	// H
	this.instance_89 = new lib.H_2("synched",0);
	this.instance_89.setTransform(197,191,1,1,0,0,0,200,150);
	this.instance_89._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_89).wait(49).to({_off:false},0).to({_off:true},15).wait(223));

	// BODY
	this.instance_90 = new lib.B_2("synched",0);
	this.instance_90.setTransform(197,191,1,1,0,0,0,200,150);
	this.instance_90._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_90).wait(49).to({_off:false},0).to({_off:true},15).wait(223));

	// LH
	this.instance_91 = new lib.LH_2("synched",0);
	this.instance_91.setTransform(193,190,1,1,0,0,0,200,150);
	this.instance_91._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_91).wait(49).to({_off:false},0).to({_off:true},15).wait(223));

	// RH
	this.instance_92 = new lib.RH_2("synched",0);
	this.instance_92.setTransform(199.5,190.3,1,1,0,0,0,200.5,150.3);
	this.instance_92._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_92).wait(49).to({_off:false},0).to({_off:true},15).wait(223));

	// crowd
	this.instance_93 = new lib.crowd("synched",0);
	this.instance_93.setTransform(200,150,1,1,0,0,0,200,150);
	this.instance_93._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_93).wait(49).to({_off:false},0).to({_off:true},15).wait(223));

	// TITLE
	this.instance_94 = new lib.TITLE("synched",0);
	this.instance_94.setTransform(199.7,120,1,1,0,0,0,150.7,113);
	this.instance_94.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_94).to({alpha:1},9,cjs.Ease.quadIn).wait(11).to({startPosition:0},0).to({alpha:0},13,cjs.Ease.cubicOut).to({_off:true},1).wait(253));

	// WALK_C
	this.instance_95 = new lib.character("synched",0);
	this.instance_95.setTransform(189.7,261,1,1,0,0,0,222.7,167);

	this.timeline.addTween(cjs.Tween.get(this.instance_95).to({scaleX:0.6607,scaleY:0.6607,x:189.75,y:261.1},48).to({_off:true},1).wait(238));

	// BACKGROUND
	this.text = new cjs.Text("", "12px 'Bauhaus93'", "#FFFFFF");
	this.text.lineHeight = 14;
	this.text.lineWidth = 100;
	this.text.parent = this;
	this.text.setTransform(-155,252.2);

	this.instance_96 = new lib.Untitled8_20260927180207();
	this.instance_96.setTransform(0,-300,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_96},{t:this.text}]}).to({state:[{t:this.instance_96}]},48).to({state:[]},1).wait(238));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-227.8,-154,1222.9,582);
// library properties:
lib.properties = {
	id: 'AD9F75A734FD0A46B261C66314C2FC96',
	width: 400,
	height: 300,
	fps: 10,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/NIGHT FAIR new_atlas_1.png?1791435632133", id:"NIGHT FAIR new_atlas_1"},
		{src:"images/NIGHT FAIR new_atlas_2.png?1791435632133", id:"NIGHT FAIR new_atlas_2"},
		{src:"images/NIGHT FAIR new_atlas_3.png?1791435632134", id:"NIGHT FAIR new_atlas_3"},
		{src:"images/NIGHT FAIR new_atlas_4.png?1791435632134", id:"NIGHT FAIR new_atlas_4"},
		{src:"images/NIGHT FAIR new_atlas_5.png?1791435632134", id:"NIGHT FAIR new_atlas_5"},
		{src:"images/NIGHT FAIR new_atlas_6.png?1791435632134", id:"NIGHT FAIR new_atlas_6"},
		{src:"images/NIGHT FAIR new_atlas_7.png?1791435632134", id:"NIGHT FAIR new_atlas_7"},
		{src:"sounds/capaholiczsfxcarnivalatmosphere402695.mp3?1791435632161", id:"capaholiczsfxcarnivalatmosphere402695"},
		{src:"sounds/WOAHsfx.mp3?1791435632161", id:"WOAHsfx"}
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
an.compositions['AD9F75A734FD0A46B261C66314C2FC96'] = {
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