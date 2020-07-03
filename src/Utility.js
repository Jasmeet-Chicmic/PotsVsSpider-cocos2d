function Utility () {}

var isPauseLayerAdded = false;
var isAnimationStop = true;
var isPauseLayerRemoved = false;
var gameType = 0;

Utility.setSound = function (value) {
   localStorage.setItem(kKeyForSound,value);
};
 
Utility.getSound = function () {
     return localStorage.getItem(kKeyForSound);
};
Utility.setHighScore = function (score) {
    localStorage.setItem(kKeyForHighScore,score);
};
Utility.getHighScore = function () {
    var highScore = 0;
    if(localStorage.getItem(kKeyForHighScore) != null){
        highScore =  parseInt(localStorage.getItem(kKeyForHighScore));
    }
   return highScore;
};
Utility.setFirstGamePlay = function (value) {
	localStorage.setItem(kKeyFirstGamePlay,value);
};
Utility.getFirstGamePlay = function () {
    var firstGamePlay = localStorage.getItem(kKeyFirstGamePlay);
    if (firstGamePlay == null){
        firstGamePlay = false;
    }else{
        firstGamePlay = parseInt(localStorage.getItem(kKeyFirstGamePlay));
    }
	return firstGamePlay;
};
Utility.postToFacebook = function (message) {


	FB.ui(
    {
      method: 'feed',
      name: 'BLACK',
      link: 'https://apps.facebook.com/blackthepuzzle',
      picture: 'http://games.frimustechnologies.com/blackcolormagic/res/Icon.png',
      caption: 'Checkout this awesome game!',
      description:   message

    },
    function(response) {
      if (response && response.post_id) {
        //alert('Succeeded to post');
      }
      else {
        //alert('Failed to post');
      }
    }
  );	
}


Utility.setColorForBackgrounds = function(red,green,blue){
    localStorage.setItem(kkeyRedColor, red);
    localStorage.setItem(kkeyGreenColor, green);
    localStorage.setItem(kkeyBlueColor, blue);

}

Utility.getRedColor = function(){
   return parseInt(localStorage.getItem(kkeyRedColor));

};

Utility.getGreenColor = function(){
    return parseInt(localStorage.getItem(kkeyGreenColor));

};

Utility.getBlueColor = function(){
    return parseInt(localStorage.getItem(kkeyBlueColor));

};

Utility.setCurrentUndoCount = function(count){
    localStorage.setItem("undoCurrentCount", count);
}

Utility.resetCurrentUndoCount = function(){
    //if(Utility.getUndoCount() >= 5){
    //    localStorage.setItem("undoCurrentCount", 5);
    //}else{
        localStorage.setItem("undoCurrentCount", Utility.getUndoCount());
    //}

}

Utility.getCurrentUndoCount = function(){
    var  undos = 0;

    if(Utility.getUndoCount() >= 5){
        undos = localStorage.getItem("undoCurrentCount");
        if (undos == null){
            undos = 5;
        }
    }else{
        undos = localStorage.getItem("undoCurrentCount");
        if (undos == null){
            undos = Utility.getUndoCount();
        }
    }

    return parseInt(undos);
}


 Utility.reduceUndoCount = function(){
    localStorage.setItem("undoCount", Utility.getUndoCount() - 1);
}

 Utility.setUndoCount = function( count){
     localStorage.setItem("undoCount", Utility.getUndoCount() + count);
}

 Utility.getUndoCount = function(){
     var undoCount = localStorage.getItem("undoCount");
     if(undoCount == null){
         undoCount = 5;

     }else{
         undoCount = parseInt(undoCount);
     }


    return undoCount;
}


Utility.getSpriteFromCache = function(filename){
    return new cc.Sprite(filename);
}

Utility.randomFloatBetween = function(minValue,maxValue){
    var  range = maxValue - minValue;
    var  thisNumber = minValue + Math.random() * range;
    return thisNumber;
}

Utility.randomIntBetween = function(minValue,maxValue){
    var  range = maxValue - minValue;
    var  thisNumber =  Math.random() * range + minValue;
    return thisNumber;
}

Utility.addSpriteSheets = function(plistName,pngName){
    cc.spriteFrameCache.addSpriteFrames(plistName,pngName);
};

Utility.getScaleFactor = function(){
    return 0.27;
}

Utility.incrementCurrentGamesPlayed = function(){
    localStorage.setItem(kKeyCurrentGamesPlayed,Utility.getCurrentGamesPlayed()+1);
}

Utility.getCurrentGamesPlayed = function(){
    var currentGames = 0;
    if (localStorage.getItem(kKeyCurrentGamesPlayed) != null){
        currentGames = parseInt(localStorage.getItem(kKeyCurrentGamesPlayed));

    }
    return currentGames;
}

Utility.resetCurrentGamesPlayed = function(){
    localStorage.setItem(kKeyCurrentGamesPlayed,0);
}

Utility.createLabel = function(text , font ,  pos , parent ,  scale,  size){
    var label = new cc.LabelTTF(text, font, size,cc.TEXT_ALIGNMENT_CENTER,cc.TEXT_ALIGNMENT_CENTER);
    label.setVerticalAlignment(cc.TEXT_ALIGNMENT_CENTER);
    label.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);
    // label.setScale(scale);
    //label.setScale(label.getScale() * 0.85);
    label.setPosition(cc.p(pos));
    label.setColor(cc.color(Utility.getRedColor(),Utility.getGreenColor(),Utility.getBlueColor()));
    parent.addChild(label);

    return label;
}

Utility.setChallengeNo = function(){
    localStorage.setItem(kChallengeNo, Utility.getChallengeNo() + 1);
}

Utility.getChallengeNo = function(){
    var challenge = 1;
    if (localStorage.getItem(kChallengeNo) != null) {
        challenge = parseInt(localStorage.getItem(kChallengeNo));
    }
    return challenge;
}
