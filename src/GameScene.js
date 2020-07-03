/**
 * Created by gsharma on 18/05/16.
 */


GameLayer  = cc.Layer.extend( {

    soundId                                 :           null,
    count8                                  :           null,
    count16                                 :           null,
    count32                                 :           null,
    count64                                 :           null,
    count128                                :           null,
    count256                                :           null,
    count512                                :           null,
    count1024                               :           null,
    count2048                               :           null,
    colorCount                              :           null,
    targetColorCount                        :           new Array(3),
    isColorAchieve                          :           new Array(3),
    colorName                               :           new Array(3),
    totalCountCollected                     :           new Array(3),
    internetPopup                           :           null,
    moveCount                               :           null,
    undoCount                               :           null,
    gameBg                                  :           null,
    hArrowSprite                            :           null,
    highestColorInGame                      :           null,
    arrowDirection                          :           null,
    Data                                    :           null,
    DataColor                               :           null,
    DataChallenge                           :           new Array(),
    Tiles                                   :           new Array(GAMESIZE),
    undoTiles                               :           new Array(GAMESIZE),
    mergeTiles                              :           new Array(GAMESIZE),
    percent                                 :           null,
    helpMenu                                :           null,
    tile2DArr                               :           new Array(),
    touchBeganPo                            :           null,
    touchNextPo                             :           null,
    touchEndPo                              :           null,
    gridLayer                               :           null,
    tileLayer                               :           null,
    animationActionsMergeDict               :           new Array(),
    animationActionsShiftDict               :           new Array(),
    tileSize                                :           null,
    undoStack                               :           new Array(),
    score                                   :           null,
    moveCountLabel                          :           null,
    scoreValue                              :           0,
    currentUndoCount                        :           null,
    stringFacebookBrag                      :           null,
    strTitleFacebookBrag                    :           null,
    tileMerge                               :           new Array(5),
    getHighestColor                         :           null,
    homeMenu                                :           null,
    gameMenu                                :           null,
    bgColorNo                               :           null,
    isWinCalled                             :           null,
    isGameOver                              :           null,
    gameOver                                :           null,
    scoreLabel                              :           null,
    gameEnd                                 :           null,
    gameEndWin                              :           null,
    highScoreLabel                          :           null,
    starsParticle                           :           null,
    noShiftLeft                             :           null,
    noShiftRight                            :           null,
    noShiftUp                               :           null,
    noShiftDown                             :           null,
    isIPad                                  :           null,
    isMoveOver                              :           null,
    noMergeLeft                             :           null,
    noMergeRight                            :           null,
    noMergeUp                               :           null,
    noMergeDown                             :           null,
    MenuItemhomeBtn                         :           null,
    MenuItempauseBtn                        :           null,
    gameOverlabel                           :           null,
    noMergeDone                             :           null,
    noShiftDone                             :           null,
    totalTime                               :           null,
    myTime                                  :           null,
    isTimerStarted                          :           null,
    correctedTime                           :           null,
    currentTime                             :           null,
    highestColor                            :           null,
    parent1                                 :           null,
    star1                                   :           null,
    star2                                   :           null,
    star3                                   :           null,
    star4                                   :           null,
    star5                                   :           null,
    isBlueCreated                           :           null,
    isDarkBlueCreated                       :           null,
    isGreenCreated                          :           null,
    isDarkGreenCreated                      :           null,
    isNewColorCreated                       :           null,
    isGameOverSequenceCalled                :           null,
    colorPtr                                :           null,
    colorBar                                :           null,
    timeDelay                               :           null,
    scoreBox                                :           null,
    listener                                :           null,
    newTileIndex                            :           null,
    startedAddingTiles                      :           null,
    winSize                                 :           null,
    isButtonClickedInGame                   :           null,
    colorImage                              :           new Array(3),


    ctor : function(){
        this._super();

    },

    onEnter : function(){
        this._super();
    },

    init : function(){
        this._super();

        // jioGameSDK.cacheAd(kJioAdsID, kGamePackage);

        this.emptyAllGamePlayArrays();
        this.highestColorInGame = 1;
        this.winSize = cc.director.getVisibleSize();
        this.soundId = 0;
        this.moveCount = 0;
        this.count8 = 0;
        this.count16 = 0;
        this.count32 = 0;
        this.count64 = 0;
        this.count128 = 0;
        this.count256 = 0;
        this.count512 = 0;
        this.count1024 = 0;
        this.count2048 = 0;
        this.isGameOverSequenceCalled = false;
        this.bgColorNo = 0;

        Utility.resetCurrentUndoCount();

        this.newTileIndex = -1;
        this.percent = 0;
        this.isMoveOver = false;
        this.tilesAnimatingCount = 0;
        this.isIPad =false;
        this.isButtonClickedInGame = false;
        this.isWinCalled = false;
        this.isBlueCreated = false;
        this.isDarkBlueCreated = false;
        this.isGreenCreated = false;
        this.isDarkGreenCreated = false;
        this.isGameOver = false;
        this.highestColor = 0;
        this.currentUndoCount = 0;
        this.isButtonClickedInGame = false;

        var levelData = cc.loader.getRes(res.kColorListPlist);

        var colorType =  5;
        this.Data = levelData["Theme_" + colorType];
        this.DataColor = this.Data["BG_Color_"+ (++this.bgColorNo)];

        this.gameBg = new cc.Sprite(res.kSpriteBackground);
        this.gameBg.setScale(this.winSize.width / this.gameBg.getContentSize().width);
        this.gameBg.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.5));
        this.addChild(this.gameBg);
        this.gameBg .setColor(cc.color(this.DataColor["R"], this.DataColor["G"], this.DataColor["B"]));
        Utility.setColorForBackgrounds(this.DataColor["R"],this.DataColor["G"],this.DataColor["B"]);
        this.isTimerStarted = false;


        this.colorBar = Utility.getSpriteFromCache(kSpriteColorBar);
        this.colorBar .setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.75));
        this.colorBar.setScale(this.winSize.width * 0.8 / this.colorBar.getContentSize().width);
        this.addChild( this.colorBar );

        this.colorPtr = Utility.getSpriteFromCache(kSpriteArrowMark);
        this.colorPtr.setPosition(cc.p(this.colorBar.getContentSize().width * 0.042 ,this.colorBar.getContentSize().height * 1.3));
        this.colorBar.addChild(this.colorPtr);

        if (gameType == GamePlayType.kSimpleGamePlay) {
            this.gamePlayHud();
        }else{
            this.challengingGamePlayHud();
        }

        this.homeBtn = new cc.MenuItemSprite(Utility.getSpriteFromCache(kSpriteHome), Utility.getSpriteFromCache(kSpriteHome), this.menuCallback,this);
        this.homeBtn.setScale(1.5);
        this.homeBtn.setPosition(cc.p(this.winSize.width*0.1,this.winSize.height * 0.9));
        this.homeBtn.setTag(kTagHomeBtn);

        var undoButton = new  cc.MenuItemSprite(new cc.Sprite("#undo.png"),new cc.Sprite("#undo.png"), this.menuCallback,this);
        undoButton.setScale(1.5);
        undoButton.setPosition(cc.p(this.winSize.width*0.25,this.winSize.height * 0.9));
        undoButton.setTag(kTagUndoBtn);

        var undoCircle = new cc.Sprite("#undoCountCircle.png");//#undoCountCircle
        undoCircle.setNormalizedPosition(cc.p(0.9,0.9));
        undoButton.addChild(undoCircle);

        var undoCount = parseInt(Utility.getCurrentUndoCount());
        this.undoCount = new cc.LabelTTF(""+undoCount, res.kGameOverFont, 30);
        this.undoCount .setNormalizedPosition(cc.p(0.5,0.5));
        this.undoCount.setVerticalAlignment(cc.VERTICAL_TEXT_ALIGNMENT_CENTER);
        //this.undoCount .setPosition(cc.p(undoCircle.getContentSize().width * 0.5,undoCircle.getContentSize().height * 0.5));
        this.undoCount .setColor(cc.color.BLACK);
        this.undoCount.setScale(0.5);
        undoCircle .addChild(this.undoCount);
        //this.undoCount .retain();sss

        this.pauseBtn = new  cc.MenuItemSprite(Utility.getSpriteFromCache(kSpritePause), Utility.getSpriteFromCache(kSpritePause), this.menuCallback,this);
        this.pauseBtn.setPosition(cc.p(this.winSize.width*0.4,this.winSize.height * 0.9));
        this.pauseBtn.setTag(kTagPauseBtn);
        this.pauseBtn.setScale(0.8);

        if (gameType == GamePlayType.kChallengingGamePlay) {
            this.homeBtn.setPosition(cc.p(this.winSize.width*0.1,this.winSize.height * 0.93));
            this.gameMenu = new cc.Menu(this.homeBtn);
        }else{
            this.gameMenu = new cc.Menu(this.homeBtn,undoButton);
        }

        this.gameMenu.setPosition(cc.p(0,0));
        this.addChild(this.gameMenu);


        this.startedAddingTiles = false;

        this.initTiles();
        this.NextStep();
        this.ResetGrid(2);
        this.NextStep();
        this.ResetGrid(2);

        this.startedAddingTiles = true;

        this.gameOverBase = new cc.LayerColor(cc.color(0,0,0), this.winSize.width, this.winSize.height);
        this.gameOverBase.setPosition(cc.p(0,0));
        this.gameOverBase.setOpacity(170);
        this.gameOverBase.setVisible(false);
        this.addChild(this.gameOverBase);

        this.gameOver = new cc.Sprite(res.kSpriteBackground);
        this.gameOver.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.5));
        this.gameOver.setScale(this.winSize.width / this.gameOver.width);
        this.gameOver.setColor(cc.color(this.DataColor["R"], this.DataColor["G"], this.DataColor["B"]));
        this.addChild(this.gameOver);

        if (gameType == GamePlayType.kSimpleGamePlay) {
            this.gameEnd = new cc.LabelTTF("GAME\nOVER", res.kGameOverFont, 60);
        }else{
            this.gameEnd = new cc.LabelTTF("CHALLENGE\nFAILED", res.kGameOverFont, 40);
        }
        this.gameEnd.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);
        //this.gameEnd.setLineHeight(this.winSize.height*0.12);
        this.gameEnd.setPosition(cc.p(this.gameOver.getContentSize().width * 0.5, this.gameOver.getContentSize().height * 0.9));
        this.gameEnd.setAnchorPoint(cc.p(0.5, 1));
        this.gameOver.addChild(this.gameEnd);
        this.gameEnd.setVisible(false);

        if (gameType == GamePlayType.kSimpleGamePlay) {
            this.gameEndWin = new cc.LabelTTF("YOU\nWIN", res.kGameOverFont, 60);
        }else{
            this.gameEndWin = new cc.LabelTTF("CHALLENGE\nCOMPLETE\n\n +2UNDOS", res.kGameOverFont, 30);
        }

        this.gameEndWin.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);
        this.gameEndWin.setPosition(cc.p(this.gameOver.getContentSize().width * 0.5, this.gameOver.getContentSize().height * 0.9));
        this.gameEndWin.setAnchorPoint(cc.p(0.5, 1));
        this.gameOver.addChild(this.gameEndWin);
        this.gameEndWin.setVisible(false);

        this.scoreLabel = new cc.LabelTTF("Time - 00:00:00", res.kGameFont, 100);
        this.scoreLabel.setPosition(cc.p(this.gameOver.width * 0.5, this.gameOver.height * 0.55));
        this.scoreLabel.setScale(Utility.getScaleFactor());
        this.gameOver.addChild(this.scoreLabel, 20);
        this.scoreLabel.setVisible(false);

        this.highScoreLabel = new cc.LabelTTF("Best Time - 00:00:00", res.kGameFont, 100);
        this.highScoreLabel.setPosition(cc.p(this.scoreLabel.getPositionX(), this.scoreLabel.getPositionY() - this.winSize.height * 0.1));
        this.highScoreLabel.setScale(Utility.getScaleFactor());
        this.gameOver.addChild(this.highScoreLabel, 20);
        this.highScoreLabel.setVisible(false);

        this.gameOver.setVisible(false);
        this.addTouchEvents();
        this.keyBoardEvents();
    },


    addTouchEvents : function(){

        var target = this;
        this.listener  =  cc.EventListener.create({

            event: cc.EventListener.TOUCH_ONE_BY_ONE,
            swallowTouches:false,

            onTouchBegan:function (touch, event) {
                target.isMoveOver = false;
                target.touchBeganPoint = touch.getLocationInView();
                if (target.tilesAnimatingCount != 0) {
                    return false;
                }
                target.unschedule(target.helpArrowScheduled);


                return true;
            },

            onTouchMoved: function (touch, event) {
                target.touchNextPoint  = touch.getLocationInView();//cc.director.convertToGL(touch.getLocationInView());
                var  touchDiff = target.touchNextPoint - target.touchBeganPoint;
                touchDiff.x = Math.abs(touchDiff.x);
                touchDiff.y = Math.abs(touchDiff.y);

                if(touchDiff.x < 10 && touchDiff.y < 5){
                    return;
                }else if(touchDiff.x < 5 && touchDiff.y < 10) {
                    return;
                }

                if (target.hintArrowSprite){
                    target.hintArrowSprite.stopAllActions();
                    target.hintArrowSprite.removeFromParent(true);
                    target.hintArrowSprite = null;
                }

                var  sub = cc.p(target.touchNextPoint.x - target.touchBeganPoint.x, target.touchNextPoint.y - target.touchBeganPoint.y);
                if (Math.abs(sub.x) >= Math.abs(sub.y)) {
                    if(Math.abs(sub.x) < 10) {
                        return;
                    }
                    if (sub.x < 0) {
                        if(!target.isMoveOver){
                            target.isMoveOver = true;
                            target.PlayGame(1);//left
                        }
                    } else {
                        if(!target.isMoveOver){
                            target.isMoveOver = true;
                            target.PlayGame(2);//right
                        }
                    }
                } else {
                    if(Math.abs(sub.y) < 10) {
                        return;
                    }
                    if (sub.y < 0) {
                        if(!target.isMoveOver){
                            target.isMoveOver = true;
                            target.PlayGame(4);
                        }
                    } else {
                        if(!target.isMoveOver){
                            target.isMoveOver = true;
                            target.PlayGame(3);
                        }
                    }
                }

            },
            onTouchEnded: function (touch, event) {
                target.isMoveOver = false;
                target.isMoveOver = false;
            },


        },this);
        cc.eventManager.addListener(this.listener, 1);
    },

    keyBoardEvents : function(){
        var target = this;
        if( 'keyboard' in cc.sys.capabilities ) {
            cc.eventManager.addListener({
                event: cc.EventListener.KEYBOARD,
                onKeyPressed:function(key, event) {
                    target.isMoveOver = false;
                    if (target.tilesAnimatingCount != 0) {
                        return false;
                    }
                    target.unschedule(target.helpArrowScheduled);
                    switch(key) {

                        case keyArrowLeft:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(1);//left
                            }

                        }

                            break;
                        case keyArrowRight:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(2);//right
                            }

                        }

                            break;
                        case keyArrowUp:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(3);//up
                            }

                        }

                            break;
                        case keyArrowDown:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(4);//down
                            }

                        }

                            break;
                        case keyW:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(3);//up
                            }

                        }

                            break;
                        case keyA:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(1);//left
                            }

                        }


                            break;
                        case keyS:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(4);//down
                            }
                        }

                            break;
                        case keyD:{
                            if(!target.isMoveOver){
                                target.isMoveOver = true;
                                target.PlayGame(2);//right
                            }

                        }


                            break;
                    }


                },


                onKeyReleased:function(key, event) {
                    target.isMoveOver = false;
                },

            }, this);
        }
    },


    challengingGamePlayHud : function(){

        this.colorBar.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.72));
        var  levelData = cc.loader.getRes(res.kChallengePlist);

        this.DataChallenge = levelData[Utility.getChallengeNo()];
        this.colorCount = 0;
        if (this.DataChallenge["color_8"] > 0) {
            this.colorName[this.colorCount] = "8";
            this.isColorAchieve[ this.colorCount] = false;
            this.targetColorCount[ this.colorCount] =  this.DataChallenge["color_8"];
            this.collectedColorIndicator(cc.color(255, 120, 0));
            this.colorCount++;
        }

        if (this.DataChallenge["color_16"] > 0) {
            this.colorName[ this.colorCount] = "16";
            this.isColorAchieve[ this.colorCount] = false;
            this.targetColorCount[ this.colorCount] =  this.DataChallenge["color_16"];
            this.collectedColorIndicator(cc.color(255, 0, 0));
            this.colorCount++;
        }
        if (this.DataChallenge["color_32"] > 0) {
            this.colorName[this.colorCount] = "32";
            this.isColorAchieve[this.colorCount] = false;
            this. targetColorCount[this.colorCount] = this.DataChallenge["color_32"];
            this.collectedColorIndicator(cc.color(83, 6, 0));
            this.colorCount++;
        }

        if (this.DataChallenge["color_64"] > 0) {
            this.colorName[this.colorCount] = "64";
            this.isColorAchieve[this.colorCount] = false;
            this.targetColorCount[this.colorCount] = this.DataChallenge["color_64"];
            this.collectedColorIndicator(cc.color(0, 186, 255));
            this.colorCount++;
        }

        if (this.DataChallenge["color_128"] > 0) {

            this.colorName[this.colorCount] = "128";
            this.isColorAchieve[this.colorCount] = false;
            this.targetColorCount[this.colorCount] = this.DataChallenge["color_128"];
            this.collectedColorIndicator(cc.color(0, 72, 255));
            this.colorCount++;
        }

        if (this.DataChallenge["color_256"] > 0) {

            this.colorName[this.colorCount] = "256";
            this.isColorAchieve[this.colorCount] = false;
            this.targetColorCount[this.colorCount] = this.DataChallenge["color_256"];
            this.collectedColorIndicator(cc.color(88, 231, 179));
            this.colorCount++;
        }

        if (this.DataChallenge["color_512"] > 0) {

            this.colorName[this.colorCount] = "512";
            this.isColorAchieve[this.colorCount] = false;
            this.targetColorCount[this.colorCount] = this.DataChallenge["color_512"];
            this.collectedColorIndicator(cc.color(0, 222, 10));
            this.colorCount++;
            // cc.log("value of Count Collect ColorCount"+ this.colorCount);
            // this.totalCountCollected[this.colorCount] = new cc.LabelTTF("10"+ "/" + this.targetColorCount[this.colorCount], res.kGameFont, 100);

        }

        if (this.DataChallenge["color_1024"] > 0) {

            this.colorName[this.colorCount] = "1024";
            this.isColorAchieve[this.colorCount] = false;
            this.targetColorCount[this.colorCount] = this.DataChallenge["color_1024"];
            this.collectedColorIndicator(cc.color(0, 123, 6));
            this.colorCount++;
        }


        if (this.DataChallenge["color_2048"] > 0) {
            this.colorCount++;
            this.colorName[this.colorCount] = "2048";
            this.isColorAchieve[this.colorCount] = false;
            this.targetColorCount[this.colorCount] = this.DataChallenge["color_2048"];
            this.collectedColorIndicator(cc.color(0, 0, 0));
            this.colorCount++;
        }

        var moveText = new cc.LabelTTF("MOVES", res.kGameOverFont, 35);
        moveText.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.9));
        //moveText.setScale(Utility.getScaleFactor()*0.6);
        this.addChild(moveText);


        this.moveCountLabel = new cc.LabelTTF("0" + "/" + this.DataChallenge["Moves"], res.kGameOverFont, 30);
        this.moveCountLabel.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.85));
        this.addChild(this.moveCountLabel);


        if (Utility.getChallengeNo() == 1) {
            this.moveCountLabel.setScale(0.0);
            this.moveCountLabel.runAction(new cc.RepeatForever(new cc.Sequence(new cc.ScaleTo(0.3,1), new cc.ScaleTo(0.6, 0.8), new cc.ScaleTo(0.3, 1))));
        }else{
            this.moveCountLabel.setScale(0.0);
            this.moveCountLabel.runAction(new cc.Sequence(new cc.ScaleTo(0.5, 1)));
            moveText.setScale(0.0);
            moveText.runAction(new cc.Sequence(new cc.ScaleTo(0.5, 1)));
        }

        var challengeText = new cc.LabelTTF("Challenge- " +  Utility.getChallengeNo(), res.kGameOverFont, 45);
        challengeText.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.96));
        //challengeText.setScale(Utility.getScaleFactor()*0.6);
        this.addChild(challengeText);

        if (Utility.getChallengeNo() == 1){
            var textMessage = new cc.LabelTTF("Swipe tile and make required color in\ngiven moves to complete challenge", res.kGameFont, 20);
            textMessage.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.8));
            //textMessage.setScale(0.5);
            textMessage.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);
            this.addChild(textMessage);
            textMessage.setTag(kTagForTextMessage);

            textMessage.runAction(new cc.Sequence(new cc.FadeOut(0), new cc.Spawn(new cc.ScaleTo(1,0.8), new cc.FadeIn(1))));
        }
    },


    removeMessageText : function(){
        this.getChildByTag(kTagForTextMessage).removeFromParent(true);
    },

    collectedColorIndicator : function(spriteColor){
        this.colorImage[this.colorCount]= new cc.Sprite("#ColorTile.png");
        switch (this.colorCount) {
            case 0:
                this.colorImage[this.colorCount].setPosition(cc.p(this.winSize.width * 0.9, this.winSize.height * 0.95));
                break;
            case 1:
                this.colorImage[this.colorCount].setPosition(cc.p(this.winSize.width * 0.9, this.winSize.height * 0.89));
                break;
            case 2:
                this.colorImage[this.colorCount].setPosition(cc.p(this.winSize.width * 0.9, this.winSize.height * 0.83));
                break;

            default:
                break;
        }

        this.colorImage[this.colorCount].setColor(spriteColor);
        this.colorImage[this.colorCount].setScale(1.0);
        this.addChild(this.colorImage[this.colorCount]);


        this.totalCountCollected[this.colorCount] = new cc.LabelTTF("0" + "/" + this.targetColorCount[this.colorCount], res.kGameFont, 80);
        this.totalCountCollected[this.colorCount].setPosition(this.colorImage[this.colorCount].getContentSize().width * -0.6, this.colorImage[this.colorCount].getContentSize().height * 0.35);
        this.totalCountCollected[this.colorCount].setAnchorPoint(cc.p(1, 0.5));
        this.colorImage[this.colorCount].addChild(this.totalCountCollected[this.colorCount]);

        if (Utility.getChallengeNo() == 1) {
            this.totalCountCollected[this.colorCount].setScale(0);
            this.totalCountCollected[this.colorCount].runAction(new cc.RepeatForever(new cc.Sequence(new cc.ScaleTo(0.3, 1), new cc.ScaleTo(0.6, 0.8), new cc.ScaleTo(0.3, 1))));
        }else{
            this.colorImage[this.colorCount].setScale(0.0);
            this.colorImage[this.colorCount].runAction(new cc.Sequence(new cc.ScaleTo(0.5, 0.4)));
        }
    },

    gamePlayHud : function(){
        this.scoreBox = Utility.getSpriteFromCache(kSpriteTimerBG);
        this.scoreBox.setPosition(cc.p(this.winSize.width * 0.935, this.winSize.height * 0.9));
        this.scoreBox.setAnchorPoint(cc.p(1, 0.5));
        this.scoreBox.setScale(1.5);
        this.addChild(this.scoreBox);

        this.score = new cc.LabelTTF("Score\n0", res.kGameOverFont, 15);
        this.score.setPosition(cc.p(this.scoreBox.getContentSize().width * 0.5,this.scoreBox.getContentSize().height * 0.5));;
        this.score.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);
        this.score.setColor(cc.color(this.DataColor["R"], this.DataColor["G"], this.DataColor["B"]));
        this.scoreBox.addChild(this.score);
    },

    menuCallback : function(pSender) {

        if(this.isButtonClickedInGame){
            return;
        }

        cc.audioEngine.stopEffect(this.soundId);
        cc.audioEngine.playEffect(res.kSoundButtonPressed, false);
        var  tag = pSender.getTag();

        switch (tag){
            case kTagHomeBtn:{
                this.gameMenu.setEnabled(true);
                this.isButtonClickedInGame = true;
                cc.director.resume();
                cc.audioEngine.playEffect(res.kSoundButtonPressed, false);
                Utility.resetCurrentUndoCount();
                cc.director.runScene(new CMMainMenuScene());
            }
                break;
            case kTagUndoBtn:{

                this.undoOneStep();
            }
                break;
            case kTagRestartBtn:{

                this.gameMenu.setEnabled(true);
                this.isButtonClickedInGame = true;
                cc.director.resume();
                cc.audioEngine.playEffect(res.kSoundButtonPressed, false);
                Utility.resetCurrentUndoCount();
                cc.director.runScene(new GameScene());
            }
                break;
            case kTagShareBtn:{
                var  shareString;
                shareString= "Black Fun is pretty cool. Dare to beat my score " + Utility.getHighScore() + ". Try it for FREE ";
                Utility.postToFacebook(shareString);
                this.fbBackButtonPressed();

            }
                break;
            case kTagShareFbBtnWithoutReward:{
                var  shareString;
                shareString= "Black Fun is pretty cool. Dare to beat my score " +this.scoreValue+". Try it for FREE";
                Utility.postToFacebook(shareString);
                this.fbBackButtonPressed();

            }
                break;
            case kTagRewardCloseBtn:{
                this.fbBackButtonPressed();
            }
                break;

            case kTagPlayBtn:{

                this.gameMenu.setEnabled(true);
                var node = this.getChildByTag(kTagForLayer);
                this.node.removeFromParent(true);
                cc.director.resume();
            }
                break;

            case kTagForUndo:{

                var node = this.getChildByTag(2000);
                node.removeFromParent(true);
                cc.director.resume();
                this.resetGameOver(null, null);
            }
                break;

            case kTagForGameOver:{
                var node = this.getChildByTag(2000);
                node.removeFromParent(true);
                cc.director.resume();
                this.callGameOverSequence(null, null);
            }
                break;

            case kTagChallengeComplete:{
                this.checkInternetConnection();
            }
                break;
            case kTagChallengeFail:{
                this.checkInternetConnection();
            }
                break;
            case kTagAchievement:{

            }
                break;
        }
    },

    fbBackButtonPressed : function(){
        var node = this.getChildByTag(kTagForLayer);
        (node.getChildByTag(kTagFBShareBoard)).runAction(new cc.Sequence.create(new cc.ScaleTo(0.1,1.15),new cc.ScaleTo(0.3,0),new cc.CallFunc(this.fbLayerRemoved, this)));
    },

    fbLayerRemoved : function(){
        var node = this.getChildByTag(kTagForLayer);
        node.removeChildByTag(kTagFBShareBoard);
        node.removeFromParent(true);
        (this.gameOver.getChildByTag(kGameOverMenu)).setEnabled(true);
        this.scoreLabel.setOpacity(255);
        this.highScoreLabel.setOpacity(255);
    },

    emptyAllGamePlayArrays : function () {

        this.Tiles = [];
        //this.Tiles = null;

        this.tile2DArr = [];
        //this.tile2DArr = null;

        this.undoTiles= [];
        //this.undoTiles = null;

        this.mergeTiles= [];
        //this.mergeTiles = null;

        this.targetColorCount= [];
        //this.targetColorCount = null;

        this.isColorAchieve= [];
        //this.isColorAchieve = null;

        this.colorName= [];
        //this.colorName = null;

        this.totalCountCollected= [];
        //this.totalCountCollected = null;

        this.animationActionsMergeDict= [];
        //this.animationActionsMergeDict = null;

        this.animationActionsShiftDict = [];
        //this.animationActionsShiftDict = null;

        this.tileMerge = [];
        //this.tileMerge = null;


    },


    checkInternetConnection : function(){
        this.gameSceneAdded();
    },

    NoSpaceAvailable : function(){
        var i = 0;
        var allFill = 1;
        for(i = 0, allFill = 1; i < GAMESIZE && allFill; ++i){
            if(this.Tiles[i] == 0){
                allFill = 0;
            }
        }
        var isMovePossible = false;

        if(allFill == 1){
            var i = 0;
            var j = 0;
            var flag = 0;
            var currentIndex=0,upIndex=0,downIndex=0,rightIndex=0,leftIndex=0,mod=0;
            var checkLeft = false,checkRight = false,checkDown = false,checkUp = false;

            for(i = 0; i < D; ++i){
                for(j = 0; j < D; j++){

                    currentIndex = D*i+j;
                    upIndex = currentIndex - 4;
                    downIndex = currentIndex + 4;
                    rightIndex = currentIndex + 1;
                    leftIndex = currentIndex - 1;

                    if(upIndex > -1) checkUp = true;
                    if(leftIndex > -1) checkLeft = true;
                    if(downIndex < 16) checkDown = true;
                    if(rightIndex < 16) checkRight = true;


                    mod = currentIndex % 4;

                    switch (mod) {
                        case 3:
                            checkRight = false;
                            break;

                        case 0:
                            checkLeft = false;
                            break;

                        default:
                            break;
                    }

                    if (checkUp) {
                        if(this.Tiles[currentIndex] == this.Tiles[upIndex]){
                            isMovePossible = true;
                            flag = 1;
                            this.arrowDirection = 3;
                            break;
                        }
                    }

                    if (checkLeft) {
                        if(this.Tiles[currentIndex] == this.Tiles[leftIndex]){
                            isMovePossible = true;
                            this.arrowDirection = 1;
                            flag = 1;
                            break;
                        }
                    }

                    if (checkRight) {
                        if(this.Tiles[currentIndex] == this.Tiles[rightIndex]){
                            isMovePossible = true;
                            this.arrowDirection = 2;
                            flag = 1;
                            break;
                        }
                    }

                    if (checkDown) {
                        if(this.Tiles[currentIndex] == this.Tiles[downIndex]){
                            isMovePossible = true;
                            this.arrowDirection = 4;
                            flag = 1;
                            break;
                        }
                    }

                    checkLeft = false;
                    checkRight = false;
                    checkDown = false;
                    checkUp = false;

                }
                if (flag == 1)
                    break;
            }

            if (!isMovePossible) {
                if (!this.isGameOverSequenceCalled) {
                    this.isGameOverSequenceCalled = true;
                    var delay = 2;
                    if (Utility.getCurrentUndoCount() > 0) {
                        delay = 0.6;
                    }
                    this.runAction(new cc.Sequence(new cc.DelayTime(delay),new cc.CallFunc(this.gameOverSequence,this)));
                }
            }
        }
        return allFill;
    },

    gameOverSequence : function(sender){
        cc.audioEngine.stopEffect(this.soundId);
        if (Utility.getCurrentUndoCount() > 0 && gameType == GamePlayType.kSimpleGamePlay) {
            this.showAlertWithTitleUndo();
        }else{
            this.callGameOverSequence(null, null);
        }
    },

    resetGameOver : function(sender, value){
        this.undoOneStep();
        this.isGameOverSequenceCalled = false;
    },

    callGameOverSequence : function(sender, value){
        this.isGameOver = true;
        this.isGameOverSequenceCalled = false;
        this.gameEnd.setVisible(true);
        this.gameOver.setVisible(true);
        this.homeBtn.setEnabled(false);

        // if (gameType == GamePlayType.kSimpleGamePlay) {
        //     this.scoreBox.setVisible(false);
        //     this.checkForFackBookBrag();
        // }else{
        //     this.colorBar.setVisible(false);
        //     this.gameOverMenuBtns();
        // }
        this.colorBar.setVisible(false);
        this.gameOverMenuBtns();
    },

    SpaceAvailable : function()
    {
        this.NoSpaceAvailable();
        return 0;
    },

    NextStep : function() {

        if(this.NoSpaceAvailable())
            return 0;

        //pending
        //; srand(time(null))
        var possiblePlacesArray = new Array();

        for (var  i = 0 ; i < GAMESIZE ; i++) {
            if (this.Tiles[i] == 0) {
                var integer = i;
                possiblePlacesArray.push(integer);
            }
        }

        // var possiblePlacesArray = new Array();
        // var _k = 0;
        // for (var i = 0 ; i < GAMESIZE ; i++) {
        //     if (this.Tiles[i] == 0) {
        //         possiblePlacesArray[_k] = i;
        //         _k++;
        //     }
        // }


        var randomNo =  Math.floor(Math.random() * (possiblePlacesArray.length));
        var index = parseInt(randomNo);
        var  indexNumber =  parseInt(possiblePlacesArray[index]);

        var  randomValue = 2;
        if (gameType == GamePlayType.kChallengingGamePlay) {
            var  value = Math.random() % 10;
            value = parseInt(value * 10);
            if (value > 7) {
                randomValue = 4;
            }
        }

        this.Tiles[indexNumber] = randomValue;
        possiblePlacesArray = null;

        if(this.startedAddingTiles){
            this.newTileIndex = indexNumber;
        }else{
            this.newTileIndex = -1;
        }
        return 1;
    },

    initTiles : function(){
        var gridImg = Utility.getSpriteFromCache(res.kGridBoundary);
        // gridImg.setScale(this.winSize.width * 0.75 / gridImg.getContentSize().width);
        gridImg.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.4));
        this.addChild(gridImg);

        this.tileLayer = new cc.LayerColor(cc.color(0,0,0), gridImg.getContentSize().width, gridImg.getContentSize().height);
        this.tileLayer.setOpacity(0);
        this.tileLayer.setPosition(cc.p(gridImg.getPosition().x - this.tileLayer.getContentSize().width * 0.5, gridImg.getPosition().y - this.tileLayer.getContentSize().height * 0.5));
        this.addChild(this.tileLayer);

        var  i = 0, j = 0;
        for(i = 0; i < GAMESIZE; ++i){
            this.Tiles[i] = 0;
        }
        for(i = D; i >= 1; --i){
            for(j = 0; j < 4 ; ++j){

                var tileBorderWid;
                var  tileBorderHei;

                var tile = new FlatTiles();
                tile.initWithSpriteFrameName();
                tile.indexH = i;
                tile.indexV = j;

                switch (D * i + j) {
                    case 0:
                        tile.type = ("16");
                        break;
                    case 4:
                        tile.type = ("64");
                        break;
                    case 8:
                        tile.type = ("128");
                        break;
                    case 10:
                        tile.type = ("8");
                        break;
                    case 13:
                        tile.type = ("4");
                        break;
                    default:
                        tile.type = ("256");
                        break;
                }
                tile.type = ("0");
                tileBorderWid = tile.getContentSize().width * 1.135;
                tileBorderHei = tile.getContentSize().height * 1.15;
                tile.setScale(2);

                // tile.setPosition(cc.p((gridImg.getPositionX() - (gridImg.getContentSize().width * 0.525 * gridImg.getScale())) + (j * tileBorderWid), (gridImg.getPositionY() - (gridImg.getContentSize().height * 0.525)) + (i * tileBorderHei)));
                // console.log("position: ", tile.getContentSize().width);

                var inBoxSpacingX = this.tileLayer.getContentSize().width * 0.03;
                var inBoxSpacingY = this.tileLayer.getContentSize().height * 0.025;
                tile.setPosition(cc.p((j * tile.getContentSize().width * 1.135 * tile.getScale()) + (tile.getContentSize().width * 0.5 * tile.getScale()) + inBoxSpacingX, ((i - 1) * tile.getContentSize().height * 1.135 * tile.getScale()) + (tile.getContentSize().height * 0.5 * tile.getScale()) + inBoxSpacingY));
                tile.posX = tile.getPositionX();
                tile.posY = tile.getPositionY();
                this.tileLayer.addChild(tile);
                this.tile2DArr.push(tile);
                tile.release();
            }
        }


    },

    calculateDelay : function(tileDiff){
        var  time = 0.15;
        return time;
    },

    ShiftRight : function(){

        var i = 0;
        var j = 0;
        var k = 0;
        // most eligible space
        var mes = 0;

        this.noShiftRight = true;

        for(i = 0; i < D; ++i){
            mes = 4*i + D-1;
            for(j = mes; j > 4*i; --j){
                if(this.Tiles[j] != 0) continue;

                for(k = j-1; k >= 4*i; --k){
                    if(this.Tiles[k] != 0) break;
                }

                if(k >= 4*i && this.Tiles[k] != 0) {
                    this.Tiles[j] = this.Tiles[k];
                    this.Tiles[k] = 0;
                    var tile = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var  tileDiff = cc.pSub(tile.getPosition() , tileJ.getPosition());

                    if (!this.animationActionsMergeDict[k]) {
                        this.timeDelay = this.calculateDelay(tileDiff.x);

                        var jump = new cc.JumpTo(this.timeDelay, cc.p(tile.posX, tile.posY), tile.getContentSize().width*0.0,1);
                        var actionPerform = true;
                        for (var count = 0; this.tileMerge[count] != null; count++) {
                            if (this.tileMerge[count] == tileJ) {
                                actionPerform = false;
                            }
                        }
                        var sequence = new cc.Sequence(new cc.ScaleTo(this.timeDelay * 0.2, 2.2),new cc.DelayTime(this.timeDelay*0.6),new cc.ScaleTo(this.timeDelay*0.2, 2));

                        if (actionPerform) {
                            this.animationActionsShiftDict[k] = new cc.Spawn(jump,sequence);
                        }else{
                            var rotate =new cc. RotateBy(this.timeDelay, 0,-180);
                            var rotateReset =new cc. RotateTo(0, 0,0);
                            this.animationActionsShiftDict[k] = new cc.Spawn(jump);
                            this.animationActionsShiftDict[j] = new cc.Sequence(new cc.DelayTime(this.timeDelay * 1.3),rotate,rotateReset,new cc.CallFunc(this.smallParticleEffect,tile, this.Tiles[j]));
                        }


                    }
                    this.noShiftRight = false;
                }
            }
        }
        this.animateTiles();
        return  this.noShiftRight;
    },

    ShiftLeft : function(){

        var i = 0;
        var j = 0;
        var k = 0;
        // most eligible space
        var mes = 0;

        this.noShiftLeft = true;

        for(i = 0; i < D; ++i){
            mes = 4*i + 0;
            for(j = mes; j < 4*i + D-1; ++j){
                if(this.Tiles[j] != 0) {
                    continue;
                }

                for(k = j+1; k <= 4*i+D-1; ++k){
                    if(this.Tiles[k] != 0) break;
                }
                if(k <= 4*i+D-1 && this.Tiles[k] != 0){
                    this.Tiles[j] = this.Tiles[k];
                    this.Tiles[k] = 0;
                    var tile = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var  tileDiff = cc.pSub(tile.getPosition() , tileJ.getPosition());

                    if (!this.animationActionsMergeDict[k]) {
                        this.timeDelay = this.calculateDelay(tileDiff.x);
                        var jump = new cc.JumpTo(this.timeDelay, cc.p(tile.posX, tile.posY),tile.getContentSize().width * 0.0,1);
                        var sequence = new cc.Sequence(new cc.ScaleTo(this.timeDelay*0.2, 2.2),new cc.DelayTime(this.timeDelay*0.6),new cc.ScaleTo(this.timeDelay*0.2, 2));
                        var actionPerform = true;
                        for (var count = 0; this.tileMerge[count] != null; count++) {
                            if (this.tileMerge[count] == tileJ) {
                                actionPerform = false;
                            }
                        }
                        if (actionPerform) {
                            this.animationActionsShiftDict[k] = new cc.Spawn(jump,sequence);
                        }else{
                            var rotate =new cc. RotateBy(this.timeDelay,0,180);
                            var rotateReset =new cc. RotateTo(0,0,0);
                            this.animationActionsShiftDict[k] = new cc.Spawn(jump);
                            this.animationActionsShiftDict[j] = new cc.Sequence(new cc.DelayTime(this.timeDelay*1.3),rotate,rotateReset,new cc.CallFunc(this.smallParticleEffect, tile, this.Tiles[j])/*, new cc.DelayTime(1.0), new cc.CallFunc(this.removeParticleEffect, this, tile))*/);
                        }
                    }

                    this.noShiftLeft = false;
                }
            }
        }
        this.animateTiles();
        return this.noShiftLeft;
    },

    ShiftDown : function(){

        var i = 0;
        var j = 0;
        var k = 0;
        // most eligible space
        var mes = 0;

        this.noShiftDown = true;

        for(i = 0; i < D; ++i){
            mes = i + D * (D-1);
            for(j = mes; j >  i; j-=4){
                if(this.Tiles[j] != 0) continue;

                for(k = j-4; k >= i; k-=4){
                    if(this.Tiles[k] != 0) break;
                }
                if(k >= i && this.Tiles[k] != 0){
                    this.Tiles[j] = this.Tiles[k];
                    this.Tiles[k] = 0;
                    var tile = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var  tileDiff = cc.pSub(tile.getPosition() , tileJ.getPosition());

                    if (!this.animationActionsMergeDict[k]) {
                        this.timeDelay = this.calculateDelay(tileDiff.y);

                        var  cfg = [
                            cc.p(tile.posX, tile.posY),
                            cc.p(tile.posX - tile.getContentSize().width*0.0, tile.posY - tileDiff.y/3),
                            cc.p(tile.posX - tile.getContentSize().width*0.0, tile.posY - (tileDiff.y/3 * 2)),
                        ];

                        var bezier = new cc.BezierTo(this.timeDelay * 1, cfg);
                        var actionPerform = true;
                        for (var count = 0; this.tileMerge[count] != null; count++) {
                            if (this.tileMerge[count] == tileJ) {
                                actionPerform = false;
                            }
                        }
                        var sequence = new cc.Sequence(new cc.ScaleTo(this.timeDelay*0.2, 2.2),new cc.DelayTime(this.timeDelay * 0.6),new cc.ScaleTo(this.timeDelay * 0.2, 2));
                        if (actionPerform) {
                            this.animationActionsShiftDict[k] = new cc.Spawn(bezier,sequence);
                        }else{
                            var rotate =new cc. RotateBy(this.timeDelay, -180,0);
                            var rotateReset = new cc. RotateTo(0, 0,0);
                            this.animationActionsShiftDict[k]  = new cc.Spawn(bezier);
                            this.animationActionsShiftDict[j] = new cc.Sequence(new cc.DelayTime(this.timeDelay*1.3),rotate,rotateReset,new cc.CallFunc(this.smallParticleEffect ,tile, this.Tiles[j])/*, new cc.DelayTime(1.0), new cc.CallFunc(this.removeParticleEffect, this, tile))*/);
                        }

                    }
                    this.noShiftDown = false;
                }
            }
        }
        this.animateTiles();
        return this.noShiftDown;
    },

    ShiftUp : function(){

        var i = 0;
        var j = 0;
        var k = 0;

        this.noShiftUp = true;

        for(i = 0; i < D; ++i){
            for(j = i; j < D*(D-1) + i; j += 4){
                if(this.Tiles[j] != 0) continue;
                for(k = j+4; k <= D*(D-1)+i; k += 4){
                    if(this.Tiles[k] != 0) break;
                }
                if(k <= D*(D-1)+i && this.Tiles[k]!= 0){
                    this.Tiles[j] = this.Tiles[k];
                    this.Tiles[k] = 0;
                    var tile = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var  tileDiff = cc.pSub(tile.getPosition() , tileJ.getPosition());

                    if (!this.animationActionsMergeDict[k]) {
                        this.timeDelay = this.calculateDelay(tileDiff.y);

                        var  cfg = [
                            cc.p(tile.posX, tile.posY),
                            cc.p(tile.posX - tile.getContentSize().width*0.0, tileJ.posY + tileDiff.y/3),
                            cc.p(tile.posX - tile.getContentSize().width*0.0, tileJ.posY + (tileDiff.y/3 * 2)),
                        ];

                        var bezier = new cc.BezierTo(this.timeDelay, cfg);
                        var actionPerform = true;
                        for (var count = 0; this.tileMerge[count] != null; count++) {
                            if (this.tileMerge[count] == tileJ) {
                                actionPerform = false;
                            }
                        }
                        var sequence = new cc.Sequence(new cc.ScaleTo(this.timeDelay*0.2, 2.2),new cc.DelayTime(this.timeDelay*0.6),new cc.ScaleTo(this.timeDelay*0.2, 2));
                        if (actionPerform) {
                            this.animationActionsShiftDict[k] = new cc.Spawn(bezier,sequence);
                        }else{
                            var rotate =new cc. RotateBy(this.timeDelay,180,0);
                            var rotateReset =new cc. RotateTo(0,0);
                            this.animationActionsShiftDict[k] = new cc.Spawn(bezier);
                            this.animationActionsShiftDict[j]  = new cc.Sequence(new cc.DelayTime(this.timeDelay*1.3),rotate,rotateReset,new cc.CallFunc(this.smallParticleEffect, tile, this.Tiles[j])/*, new cc.DelayTime(1.0), new cc.CallFunc(this.removeParticleEffect, this, tile))*/);
                        }
                    }
                    this.noShiftUp = false;
                }
            }
        }
        this.animateTiles();
        return this.noShiftUp;
    },

    MergeRight : function(){

        var countTile = 0;
        var i = 0;
        var j = 0;
        var k = 0;

        this.noMergeRight = true;
        for(i = 0; i < D; ++i){
            for(j = 4*i + D-1; j > 4*i; --j){
                if(this.Tiles[j]==0) continue;
                for(k = j-1; k >= 4*i; --k){
                    var tile = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var tileDiff = cc.pSub(tile.getPosition() ,  tileJ.getPosition());
                    if(this.Tiles[k]==0) continue;
                    if(this.Tiles[k] == this.Tiles[j]){
                        this.tileMerge[countTile] = tile;
                        countTile++;
                        this.timeDelay = this.calculateDelay(tileDiff.x);
                        this.animationActionsMergeDict[k] = new cc.MoveTo(this.timeDelay,cc.p(tile.posX, tile.posY));

                        this.Tiles[j] *= 2;
                        this.Tiles[k] = 0;

                        var rotate      =   new cc. RotateBy(this.timeDelay,0,-180);
                        var rotateReset =   new cc.RotateTo(0,0,0);
                        this.animationActionsMergeDict[j]  = new cc.Sequence(new cc.DelayTime(this.timeDelay  * 1.1), rotate, rotateReset, new cc.CallFunc(this.smallParticleEffect, tile, this.Tiles[j]));

                        this.scoreValue += this.Tiles[j];
                        this.incrementCount(this.Tiles[j]);
                        if (this.score) {
                            this.score.setString("Score\n"+this.scoreValue);
                        }
                        j = k;
                        this.noMergeRight = false;

                    }
                    break;
                }
            }
        }
        this.animateTiles();
        return this.noMergeRight;
    },

    MergeLeft : function(){

        var countTile = 0;
        var i = 0;
        var j = 0;
        var k = 0;

        this.noMergeLeft = true;

        for(i = 0; i < D; ++i){
            for(j = 4*i; j < 4*i + D-1; ++j){
                if(this.Tiles[j] == 0) {
                    continue;
                }
                for(k = j+1; k <= 4*i + D-1; ++k){
                    var tile = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var  tileDiff = cc.pSub(tile.getPosition() , tileJ.getPosition());
                    if(this.Tiles[k] == 0) continue;
                    if(this.Tiles[j] == this.Tiles[k]){
                        this.tileMerge[countTile] = tile;
                        countTile++;
                        this.timeDelay = this.calculateDelay(tileDiff.x);
                        this.animationActionsMergeDict[k] = new cc.MoveTo(this.timeDelay,cc.p(tile.posX, tile.posY));

                        this.Tiles[j] *= 2;
                        this.Tiles[k] = 0;

                        var rotate =new cc. RotateBy(this.timeDelay, 0,180);
                        var rotateReset =new cc. RotateTo(0,0,0);
                        this.animationActionsMergeDict[j] = new cc.Sequence(new cc.DelayTime(this.timeDelay*1.1),rotate,rotateReset,new cc.CallFunc(this.smallParticleEffect, tile, this.Tiles[j])/*, new cc.DelayTime(1.0), new cc.CallFunc(this.removeParticleEffect, this, tile))*/);


                        this.scoreValue += this.Tiles[j];
                        if (this.score) {
                            this.score.setString("Score\n"+this.scoreValue);
                        }

                        this.incrementCount(this.Tiles[j]);
                        j = k;
                        this.noMergeLeft = false;

                    }

                    break;
                }

            }

        }
        this.animateTiles();
        return this.noMergeLeft;
    },

    MergeDown : function(){

        var countTile = 0;
        var i = 0;
        var j = 0;
        var k = 0;

        this.noMergeDown = true;

        for(i = 0; i < D; ++i){
            for(j = D*(D-1) + i; j > i; j -= D){
                if(this.Tiles[j] == 0) continue;
                for(k = j - D; k >= i; k -= D){
                    var tile = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var  tileDiff = cc.pSub(tile.getPosition() , tileJ.getPosition());
                    if(this.Tiles[k] == 0) continue;
                    if(this.Tiles[j] == this.Tiles[k]){
                        this.tileMerge[countTile] = tile;
                        countTile++;
                        this.timeDelay = this.calculateDelay(tileDiff.x);
                        this.animationActionsMergeDict[k] = new cc.MoveTo(this.timeDelay,cc.p(tile.posX, tile.posY));

                        this.Tiles[j] *= 2;
                        this.Tiles[k] = 0;

                        var rotate =new cc. RotateBy(this.timeDelay, cc.p-180,0);
                        var rotateReset =new cc. RotateTo(0,0,0);
                        this.animationActionsMergeDict[j] = new cc.Sequence(new cc.DelayTime(this.timeDelay*1.1),rotate,rotateReset,new cc.CallFunc(this.smallParticleEffect,tile, this.Tiles[j]/*, new cc.DelayTime(1.0), new cc.CallFunc(this.removeParticleEffect, this, tile))*/));


                        this.scoreValue += this.Tiles[j];
                        if (this.score) {
                            this.score.setString("Score\n"+this.scoreValue);
                        }
                        this.incrementCount(this.Tiles[j]);
                        j = k;
                        this.noMergeDown = false;
                    }

                    break;
                }

            }

        }

        this.animateTiles();

        return this.noMergeDown;
    },

    MergeUp : function(){

        var countTile = 0;
        var i = 0;
        var j = 0;
        var k = 0;

        this.noMergeUp = true;

        for(i = 0; i < D; ++i){
            for(j = i; j < D*(D-1) + i; j += D){
                if(this.Tiles[j] == 0) continue;
                for(k = j + D; k <= D*(D-1) + i; k += D){
                    var tileK = this.tile2DArr[j];
                    var tileJ = this.tile2DArr[k];
                    var  tileDiff = cc.pSub(tileK.getPosition() ,  tileJ.getPosition());
                    if(this.Tiles[k] == 0) continue;
                    if(this.Tiles[j] == this.Tiles[k]){
                        this.tileMerge[countTile] = tileK;
                        countTile++;
                        this.timeDelay = this.calculateDelay(tileDiff.x);
                        this.animationActionsMergeDict[k] = new cc.MoveTo(this.timeDelay,cc.p(tileK.posX, tileK.posY));
                        this.Tiles[j] *= 2;
                        this.Tiles[k] = 0;
                        var rotate =new cc. RotateBy(this.timeDelay, 180,0);
                        var rotateReset =new cc. RotateTo(0, 0,0);
                        this.animationActionsMergeDict[j] = new cc.Sequence(new cc.DelayTime(this.timeDelay*1.1),rotate,rotateReset,new cc.CallFunc(this.smallParticleEffect, tileK, this.Tiles[j]/*, new cc.DelayTime(1.0), new cc.CallFunc(this.removeParticleEffect, this, tileK))*/));

                        this.scoreValue+=this.Tiles[j];
                        if (this.score) {
                            this.score.setString("Score\n"+this.scoreValue);
                        }
                        this.incrementCount(this.Tiles[j]);
                        j = k;
                        this.noMergeUp = false;
                    }
                    break;
                }
            }
        }
        this.animateTiles();
        return this.noMergeUp;
    },

    animateTiles : function() {
        this.tilesAnimatingCount++;
        for(var  key in  this.animationActionsShiftDict){
            var  pSubClassObj = this.animationActionsShiftDict[key];
            var tile = this.tile2DArr[key];
            tile.stopAllActions();
            tile.setScale(2);
            tile.setRotation(0);
            tile.setPosition(cc.p(tile.posX, tile.posY));
            tile.setLocalZOrder(1000);
            tile.runAction(pSubClassObj);
        }

        this.animationActionsShiftDict = [];


        for(var  key in  this.animationActionsMergeDict){
            var  pSubClassObj = this.animationActionsMergeDict[key];
            var tile = this.tile2DArr[key];
            tile.stopAllActions();
            tile.setScale(2);
            tile.setRotation(0);
            tile.setPosition(cc.p(tile.posX, tile.posY));
            tile.setLocalZOrder(1000);
            tile.runAction(pSubClassObj);
        }

        this.animationActionsMergeDict = [];
        this.timeDelay =  this.calculateDelay(0);

        this.runAction(new cc.Sequence(new cc.DelayTime(this.timeDelay * 1.2),new cc.CallFunc(this.callResetGrid,this)));
    },

    callResetGrid : function(sender){
        this.ResetGrid(1);
        this.tilesAnimatingCount--;
    },

    movePointer : function(value){
        if(this.highestColor < value){
            if (this.bgColorNo == 10){
                this.bgColorNo = 0;
            }
            this.highestColorInGame++;
            switch (this.highestColorInGame) {
                case 2:
                    this.getHighestColor= cc.color(255, 210, 0);
                    break;
                case 3:
                    this.getHighestColor= cc.color(255, 120, 0);
                    break;
                case 4:
                    this.getHighestColor= cc.color(255, 0, 0);
                    break;
                case 5:
                    this.getHighestColor= cc.color(83, 6, 0);
                    break;
                case 6:
                    this.getHighestColor= cc.color(0, 186, 255);
                    break;
                case 7:
                    this.getHighestColor= cc.color(0, 72, 255);
                    break;
                case 8:
                    this.getHighestColor= cc.color(88,231,179);
                    break;
                case 9:
                    this.getHighestColor= cc.color(0, 222, 10);
                    break;
                case 10:
                    this.getHighestColor= cc.color(0, 123, 6);
                    break;
                case 11:
                    this.getHighestColor= cc.color(0, 0, 0);
                    break;
                default:
                    break;
            }
            this.highestColor = value;
            this.colorPtr.runAction(new cc.Sequence(new cc.MoveBy(0.3, cc.p(this.colorBar.getContentSize().width * 0.102,0)), new cc.MoveBy(0.01, cc.p(-this.colorBar.getContentSize().width * 0.01,0))));

            this.DataColor = this.Data["BG_Color_" + (++this.bgColorNo)];
            this.gameBg.setColor(cc.color(this.DataColor["R"], this.DataColor["G"], this.DataColor["B"]));
            if (this.gameOver != null){
                this.gameOver.setColor(cc.color(this.DataColor["R"], this.DataColor["G"], this.DataColor["B"]));
            }
            if (gameType == GamePlayType.kSimpleGamePlay) {
                this.score.setColor(cc.color(this.DataColor["R"], this.DataColor["G"], this.DataColor["B"]));
            }
            Utility.setColorForBackgrounds(this.DataColor["R"],this.DataColor["G"],this.DataColor["B"]);
        }
    },

    ResetGrid : function(type){
        var i = 0, j = 0;
        var flag=0;
        if(type == 1){
            for(i = 0; i < D; ++i){
                for(j = 0; j < D; ++j){
                    var tile =  this.tile2DArr[D*i+j];
                    tile.setScale(2);
                    tile.setRotation(0);
                    tile.setPosition(cc.p(tile.posX, tile.posY));
                    tile.setLocalZOrder(0);
                }
            }
            flag = 1;
        }
        if(flag == 1 || type == 2){
            for(i = 0; i < D; ++i){
                for(j = 0; j < D; ++j){
                    var flatTile =  this.tile2DArr[D*i+j];
                    if(this.Tiles[D*i+j] == 0){
                        flatTile.setVisible(false);
                        flatTile.type = ("0");
                    }else if(this.Tiles[D*i+j] == 2){
                        //white
                        flatTile.setColor(cc.color(255, 255, 255));
                        flatTile.type = ("2");
                        flatTile.setVisible(true);
                    }else if(this.Tiles[D*i+j] == 4){
                        //yellow
                        flatTile.setColor(cc.color(255, 210, 0));
                        flatTile.type = ("4");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                    }else if(this.Tiles[D*i+j] == 8){
                        //orange
                        flatTile.setColor(cc.color(255, 120, 0));
                        flatTile.type = ("8");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                    }else if(this.Tiles[D*i+j] == 16){
                        //red
                        flatTile.setColor(cc.color(255, 0, 0));
                        flatTile.type = ("16");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                    }else if(this.Tiles[D*i+j] == 32){
                        //brown
                        flatTile.setColor(cc.color(83, 6, 0));//change

                        flatTile.type = ("32");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                    }else if(this.Tiles[D*i+j] == 64){
                        //skyBlue
                        localStorage.setItem(kBrownFirstTimeCome, false);
                        flatTile.setColor(cc.color(0, 186, 255));

                        flatTile.type = ("64");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                        if(!this.isBlueCreated){
                            this.isBlueCreated = true;
                        }
                    }else if(this.Tiles[D*i+j] == 128){
                        //blue
                        localStorage.setItem(kSkyBlueFirstTimeCome, false);
                        flatTile.setColor(cc.color(0, 72, 255));
                        flatTile.type = ("128");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                        if(!this.isDarkBlueCreated){
                            this.isDarkBlueCreated = true;
                        }

                    }else if(this.Tiles[D*i+j] == 256){
                        //green
                        localStorage.setItem(kBlueFirstTimeCome, false);
                        flatTile.setColor(cc.color(88,231,179));
                        flatTile.type = ("256");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                        if(!this.isNewColorCreated){
                            this.isNewColorCreated = true;
                        }
                    }else if(this.Tiles[D*i+j] == 512){//129, 212, 250
                        //parrot
                        localStorage.setItem(kNewColorFirstTimeCome, false);

                        flatTile.setColor(cc.color(0, 222, 10));//change
                        flatTile.type = ("512");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                        if(!this.isGreenCreated){
                            this.isGreenCreated = true;
                        }
                    }else if(this.Tiles[D*i+j] == 1024){
                        //green
                        localStorage.setItem(kParrotFirstTimeCome, false);
                        flatTile.setColor(cc.color(0, 123, 6));
                        flatTile.type = ("1024");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                        if(!this.isDarkGreenCreated){
                            this.isDarkGreenCreated = true;
                        }
                    }else if(this.Tiles[D*i+j] == 2048){
                        //black
                        this.highestColorInGame = 1;
                        localStorage.setItem(kGreenFirstTimeCome, false);
                        flatTile.setColor(cc.color(0, 0, 0));//change
                        flatTile.type = ("2048");
                        flatTile.setVisible(true);
                        this.movePointer(parseInt(flatTile.type));
                        //call win screen
                        this.gameWinCalled();

                        flatTile.setVisible(true);
                    }

                    if(D*i+j == this.newTileIndex &&  this.newTileIndex != -1){
                        flatTile.runAction(new cc.Sequence(new cc.ScaleTo(0, 2),new cc.ScaleTo(0.1, 1.8),new cc.ScaleTo(0.1, 2)));
                    }
                }
            }
        }
    },

    gameWinCalled : function(){
        if(! this.isGameOver && !this.isWinCalled){
            this.isWinCalled = true;
            cc.audioEngine.stopEffect(this.soundId);
            cc.audioEngine.playEffect(res.kSoundClapping, false);
            this.runAction(new cc.Sequence(new cc.DelayTime(3), new cc.CallFunc(this.winSequence,this)));
        }
    },

    smallParticleEffect : function(parent, preColorIndex){
        var  levelData = cc.loader.getRes(res.kParticleColorPlist);
        var ParticleData = levelData["color_"+ preColorIndex];
        var  newColor = cc.color(ParticleData["R"],ParticleData["G"], ParticleData["B"]);
        var starsParticleE = new cc.ParticleSystem(res.kTileSplashPlist);
        starsParticleE.setPosition(cc.p(parent.getContentSize().width * 0.5,parent.getContentSize().height * 0.5));
        starsParticleE.setTag(1001);
        starsParticleE.setStartColor(newColor);
        starsParticleE.setEndColor(newColor);
        starsParticleE.setScale(0.5);
        parent.addChild(starsParticleE, 100);
        this.runAction(new cc.Sequence(new cc.DelayTime(0.5), new cc.CallFunc(this.removeParticleEffect, this, parent)));
    },

    removeParticleEffect : function(sender, parent){
        var starsParticle = parent.getChildByTag(1001);
        starsParticle.removeFromParent(true);
    },

    winSequence : function(sender){
        if (gameType == GamePlayType.kSimpleGamePlay) {
            this.scoreBox.setVisible(false);
        }

        this.stringFacebookBrag = ("Your new best score is " + Utility.getHighScore());

        this.strTitleFacebookBrag = ("New best score!");



        this.gameEnd.setVisible(false);
        this.gameEndWin.setVisible(true);
        this.highScoreLabel.setVisible(false);
        this.gameOver.setVisible(true);
        this.homeBtn.setEnabled(false);

        this.gameOverMenuBtns();
        if (gameType == GamePlayType.kSimpleGamePlay){
            this.scoreBox.setVisible(true);
            this.addFBShareWithoutReward();
        }else{
            this.colorBar.setVisible(false);
            Utility.setChallengeNo();
        }
        //Utility.unlockAchievement(("%s", DataChallenge["AchievementID"].asString().c_str()), ("Challenge %d", Utility.getChallengeNo()));

    },

    winActions : function(parent){
        this.parent1 = parent;
        if (this.starsParticle != null) {
            this.removeChild(this.starsParticle, true);
        }
    },
    particleRun: function(){
        this.star1.runAction(new cc.FadeOut(1));
        var  value = Utility.isPad?100:50;
        for(var  i = 0; i < 4;i++){
            switch (i) {
                case 0:
                    this.star2 = Utility.getSpriteFromCache(kSpriteSparckle);
                    this.star2.setPosition(cc.p(this.parent1.getContentSize().width * 0.5 - value, this.parent1.getContentSize().height * 0.5 + value));
                    this.star2.setScale(0.75);
                    this.parent1.addChild(this.star2, 1000);
                    this.star2.runAction(new cc.FadeOut(2));
                    break;
                case 1:
                    this.star3 = Utility.getSpriteFromCache(kSpriteSparckle);
                    this.star3.setPosition(cc.p(this.parent1.getContentSize().width * 0.5 + value, this.parent1.getContentSize().height * 0.5 + value));
                    this.star3.setScale(0.75);
                    this.parent1.addChild(this.star3, 1000);
                    this.star3.runAction(new cc.FadeOut(2));
                    break;
                case 2:
                    this.star4 = Utility.getSpriteFromCache(kSpriteSparckle);
                    this.star4.setPosition(cc.p(this.parent1.getContentSize().width * 0.5 - value, this.parent1.getContentSize().height * 0.5 - value));
                    this.star4.setScale(0.75);
                    this.parent1.addChild(this.star4, 1000);
                    this.star4.runAction(new cc.FadeOut(2));
                    break;
                case 3:
                    this.star5 = Utility.getSpriteFromCache(kSpriteSparckle);
                    this.star5.setPosition(cc.p(this.parent1.getContentSize().width * 0.5 + value, this.parent1.getContentSize().height * 0.5 - value));
                    this.star5.setScale(0.75);
                    this.parent1.addChild(this.star5, 1000);
                    this.star5.runAction(new cc.FadeOut(2));
                    break;
                default:
                    break;
            }
        }

    },

    PlayGame : function(choice){
        var userChoice = choice;
        cc.log("value of choice"+choice);
        if(!this.isGameOver && !this.isWinCalled && !this.isGameOverSequenceCalled)
        {
            this.helpMenu = 500;
            for (var count = 0; count < 5; count++) {
                this.tileMerge[count] = null;
            }

            var temp = new Array(GAMESIZE);
            for(var idx = 0 ; idx < GAMESIZE ; idx++){
                temp[idx] = this.Tiles[idx];
            }
            this.undoStack.push(temp);

            switch(userChoice){
                case 1:
                    this.noMergeDone =  this.MergeLeft();
                    this.noShiftDone =  this.ShiftLeft();
                    this.schedule(this.helpArrowScheduled);
                    break;
                case 2:
                    this.noMergeDone =  this.MergeRight();
                    this.noShiftDone =  this.ShiftRight();
                    this.schedule(this.helpArrowScheduled);
                    break;
                case 3:
                    this.noMergeDone =  this.MergeUp();
                    this.noShiftDone =  this.ShiftUp();
                    this.schedule(this.helpArrowScheduled);
                    break;
                case 4:
                    this.noMergeDone =  this.MergeDown();
                    this.noShiftDone =  this.ShiftDown();
                    this.schedule(this.helpArrowScheduled);
                    break;
            }
            if (! this.noMergeDone || ! this.noShiftDone) {
                this.moveCount++;
            }
            if(! this.noMergeDone){
                cc.audioEngine.playEffect(res.kSoundMergeTile, false);
            }

            if(! this.noShiftDone){
                cc.audioEngine.playEffect(res.kSoundShiftTiles, false);
            }

            if (! this.noShiftDone || ! this.noMergeDone) {
                if(!this.NextStep()){
                    return;
                }
            }

            if(this.noShiftDone){
                this.newTileIndex = -1;
            }

            this.SpaceAvailable();

            if (gameType == GamePlayType.kChallengingGamePlay){
                // if ( this.moveCountLabel != null)
                this.moveCountLabel.setString(this.moveCount + "/" + this.DataChallenge["Moves"]);
                this.terverseGrid();
            }
        }
    },

    incrementCount : function(Value){
        switch (Value) {
            case 8:
                this.count8++;
                break;
            case 16:
                this.count16++;
                break;
            case 32:
                this.count32++;
                break;
            case 64:
                this.count64++;
                break;
            case 128:
                this.count128++;
                break;
            case 256:
                this.count256++;
                break;
            case 512:
                this.count512++;
                break;
            case 1024:
                this.count1024++;
                break;
            case 2048:
                this.count2048++;
                break;
            default:
                break;
        }
    },

    terverseGrid : function(){
        for(var i = 0; i < D; ++i){
            for(var  j = 0; j < D; ++j){
                switch (this.Tiles[D*i+j]) {
                    case 8:{
                        for (var  a = 0; a < this.colorCount; a++) {
                            //cc.log("eror in case 8");
                            if (this.colorName[a] == "8") {

                                if (this.count8 <= this.targetColorCount[a]) {
                                    this.totalCountCollected[a].setString(this.count8 + "/" + this.targetColorCount[a]);

                                }
                                if (this.count8 == this.targetColorCount[a]){
                                    this.isColorAchieve[a] = true;
                                    this.addTickOnColor(a);
                                }
                            }
                        }
                    }
                        break;
                    case 16:{
                        //cc.log("eror in case 16");
                        for (var b = 0; b < this.colorCount; b++) {
                            if (this.colorName[b] == "16") {
                                if (this.count16 <= this.targetColorCount[b]) {
                                    this.totalCountCollected[b].setString(this.count16 + "/" + this.targetColorCount[b]);
                                }
                                if (this.count16 == this.targetColorCount[b]){
                                    this.isColorAchieve[b] = true;
                                    this.addTickOnColor(b);
                                }
                            }
                        }
                    }
                        break;
                    case 32:{
                        //cc.log("eror in case 32");
                        for (var c = 0; c < this.colorCount; c++) {
                            if (this.colorName[c] == "32") {
                                if (this.count32 <= this.targetColorCount[c]) {
                                    this.totalCountCollected[c].setString(this.count32 + "/" + this.targetColorCount[c]);
                                }

                                if (this.count32 == this.targetColorCount[c]){
                                    this.isColorAchieve[c] = true;
                                    this.addTickOnColor(c);
                                }
                            }
                        }
                    }
                        break;
                    case 64:{
                        //cc.log("eror in case 64");
                        for (var d = 0; d < this.colorCount; d++) {
                            if (this.colorName[d] == "64") {

                                if (this.count64 <= this.targetColorCount[d]) {
                                    this.totalCountCollected[d].setString(this.count64 + "/" + this.targetColorCount[d]);
                                }


                                if (this.count64 == this.targetColorCount[d]){
                                    this.isColorAchieve[d] = true;
                                    this.addTickOnColor(d);

                                }
                            }
                        }
                    }
                        break;
                    case 128:{
                        //cc.log("eror in case 128");
                        for (var  e = 0; e < this.colorCount; e++) {
                            if (this.colorName[e] == "128") {
                                if (this.count128 <= this.targetColorCount[e]) {
                                    this.totalCountCollected[e].setString(this.count128 + "/" +  this.targetColorCount[e]);
                                }

                                if (this.count128 == this.targetColorCount[e]){
                                    this.isColorAchieve[e] = true;
                                    this.addTickOnColor(e);
                                }
                            }
                        }
                    }
                        break;
                    case 256:{
                        //cc.log("eror in case 256");
                        for (var  f = 0; f < this.colorCount; f++) {
                            if (this.colorName[f] == "256") {

                                if (this.count256 <= this.targetColorCount[f]) {
                                    this.totalCountCollected[f].setString(this.count256 + "/" + this.targetColorCount[f]);
                                }
                                if (this.count256 == this.targetColorCount[f]){
                                    this.isColorAchieve[f] = true;
                                    this.addTickOnColor(f);
                                }
                            }
                        }
                    }
                        break;
                    case 512:{
                        //cc.log("eror in case 512");
                        for (var g = 0; g < this.colorCount; g++) {
                            if (this.colorName[g] == "512") {

                                if (this.count512 <= this.targetColorCount[g]) {
                                    cc.log("value of this.count512"+this.count512);
                                    cc.log("value of g "+ g);
                                    this.totalCountCollected[g].setString(this.count512 + "/" +this.targetColorCount[g]);
                                }
                                if (this.count512 == this.targetColorCount[g]){
                                    this.isColorAchieve[g] = true;
                                    this.addTickOnColor(g);

                                }
                            }
                        }
                    }
                        break;
                    case 1024:{
                        //cc.log("eror in case 1024");
                        for (var  h = 0; h < this.colorCount; h++) {
                            if (this.colorName[h] == "1024") {
                                if (this.count1024 <= this.targetColorCount[h]) {
                                    this.totalCountCollected[h].setString(this.count1024 + "/" + this.targetColorCount[h]);
                                }
                                if (this.count1024 == this.targetColorCount[h]){
                                    this.isColorAchieve[h] = true;
                                    this.addTickOnColor(h);
                                }
                            }
                        }
                    }
                        break;
                    case 2048:{
                        //cc.log("eror in case 2048");
                        for (var  j = 0; j < this.colorCount; j++) {
                            if (this.colorName[j] == "2048") {
                                if (this.count2048 <= this.targetColorCount[j]) {
                                    this.totalCountCollected[j].setString( this.count2048+ "/" + this.targetColorCount[j]);
                                }
                                if (this.count2048 == this.targetColorCount[j]){
                                    this.isColorAchieve[j] = true;
                                    this.addTickOnColor(j);
                                }
                            }
                        }
                    }
                        break;
                    default:
                        break;
                }
            }
        }
        var  isGameWin = true;
        for (var  i = 0; i < this.colorCount; i++) {
            if (!this.isColorAchieve[i]) {
                isGameWin = false;
            }
        }
        if (isGameWin) {
            this.gameWinCalled();
        }else{
            if (this.DataChallenge["Moves"] <= this.moveCount) {
                this.isGameOver = true;
                this.runAction(new cc.Sequence(new cc.DelayTime(2),new cc.CallFunc(this.gameOverSequence,this)));
            }else if (this.DataChallenge["Moves"] == this.moveCount + 3){
                this.moveCountLabel.setColor(cc.color.RED);
                if (Utility.getChallengeNo() != 1) {
                    this.moveCountLabel.runAction(new cc.RepeatForever(new cc.Sequence(new cc.ScaleTo(0.2, 0.7), new cc.ScaleTo(0.4, 0.7), new cc.ScaleTo(0.2, 1.2))));
                }
            }
            if (this.DataChallenge["Moves"] <= this.moveCount + 3) {
                this.soundId = cc.audioEngine.playEffect(res.kSoundMoveEnded, false);
            }
        }
    },

    changeTextureOfHintArrow : function(sender, imgName)
    {
        if (this.hintArrowSprite)
            this.hintArrowSprite.setSpriteFrame(new cc.SpriteFrame(imgName));
    },

    undoOneStep : function(){
        if(this.undoStack.length == 0){
            alert("Undo is not allowed at first step.", "Sorry!");
        }else{
            if(Utility.getCurrentUndoCount() > 0){
                this.currentUndoCount++;
                var temp = this.undoStack[this.undoStack.length - 1];//top
                this.undoStack.pop();
                for (var  idx = 0 ; idx < GAMESIZE; idx++) {
                    this.Tiles[idx] = temp[idx];
                }
                this.ResetGrid(1);
                Utility.setCurrentUndoCount(Utility.getCurrentUndoCount() - 1);
                this.undoCount
                    .setString(Utility.getCurrentUndoCount());
                Utility.reduceUndoCount();
            }else {
                alert("Maximum allowed undos are already consumed.", "Sorry!");
            }
        }

    },

    helpArrowScheduled : function(dt){
        this.helpMenu--;
        if (this.helpMenu <= 0) {
            this.arrowDirection = 0;
            this.unschedule(this.helpArrowScheduled);
            this.checkHintSpriteDirection();

            this.hintArrowSprite = Utility.getSpriteFromCache("#arrowWithShadow.png");
            this.hintArrowSprite.setPosition(cc.p(this.winSize.width * 0.6, this.winSize.height * 0.401));
            this.hintArrowSprite.setScale(2);
            this.hintArrowSprite.setOpacity(0);
            var  startPoint, endPoint;
            switch (this.arrowDirection) {
                case 1:{
                    //left
                    this.hintArrowSprite.setRotation(-180);
                    startPoint = cc.p(this.winSize.width * 0.6, this.winSize.height * 0.43);
                    endPoint = cc.p(this.winSize.width * 0.4, this.winSize.height * 0.43);
                    break;
                }
                case 2:{
                    //Right
                    this.hintArrowSprite.setPosition(cc.p(this.winSize.width * 0.4, this.winSize.height * 0.43));
                    startPoint = cc.p(this.winSize.width * 0.4, this.winSize.height * 0.43);
                    endPoint = cc.p(this.winSize.width * 0.6, this.winSize.height * 0.43);
                    break;
                }
                case 3:{
                    //upper
                    this.hintArrowSprite.setRotation(-90);
                    startPoint = cc.p(this.winSize.width * 0.53, this.winSize.height * 0.35);
                    endPoint = cc.p(this.winSize.width * 0.53, this.winSize.height * 0.45);
                    this.hintArrowSprite.setPosition(cc.p(this.winSize.width * 0.53, this.winSize.height * 0.35));
                    break;
                }
                case 4:{
                    //lower
                    this.hintArrowSprite.setRotation(90);
                    startPoint = cc.p(this.winSize.width * 0.53, this.winSize.height * 0.45);
                    endPoint = cc.p(this.winSize.width * 0.53, this.winSize.height * 0.35);
                    this.hintArrowSprite.setPosition(cc.p(this.winSize.width * 0.53, this.winSize.height * 0.45));
                    break;
                }
                default:
                    break;
            }

            var spawn  = new cc.Spawn(new cc.FadeIn(0.5),new cc.ScaleTo(0.5, 0.5));
            var  spawn2 = new cc.Spawn(new cc.FadeOut(0.5), new cc.ScaleTo(0.5, 0.7));
            var sequence = new cc.Sequence(new cc.DelayTime(0.5),spawn,new cc.CallFunc(this.changeTextureOfHintArrow,this,"#arrowWithoutShadow.png"),new cc.MoveTo(0.5, endPoint),new cc.CallFunc(this.changeTextureOfHintArrow,this,"#arrowWithShadow.png"),spawn2,new cc.MoveTo(0.0, startPoint));
            //this.hintArrowSprite.runAction(new cc.RepeatForever(new cc.Sequence(new cc.DelayTime(0.5),new cc.Spawn(new cc.FadeIn(0.5),new cc.ScaleTo(0.5, 0.5)), new cc.CallFunc(this.changeTextureOfHintArrow,this,"#arrowWithoutShadow.png")), new cc.MoveTo(0.5, endPoint), new cc.CallFunc(this.changeTextureOfHintArrow,this,"#arrowWithShadow.png")),new cc.Spawn(new cc.FadeOut(0.5), new cc.ScaleTo(0.5, 0.7)),new cc.MoveTo(0.0, startPoint));

            this.hintArrowSprite.runAction(new cc.RepeatForever(sequence));
            if (this.arrowDirection) {
                this.addChild(this.hintArrowSprite, 100);
            }else{
                this.hintArrowSprite = null;
            }
        }
    },

    checkHintSpriteDirection : function(){

        // check row wise

        this.arrowDirection = 0;
        if((Math.random() % 20) % 2 == 0)
        {
            if(!this.checkForMoveAvailablity(true))
                this.checkForMoveAvailablity(false);
        }
        else
        {
            if(!this.checkForMoveAvailablity(false))
                this.checkForMoveAvailablity(true);
        }
    },

    checkForMoveAvailablity : function(rowOrColumnWise)
    {
        var  indexPre,indexNext;
        var  initialDirection;

        if(rowOrColumnWise)
            initialDirection = 1;
        else
            initialDirection = 3;

        var  exitForLoop = false;
        for(var  rowNumber = 0;(rowNumber<D && !exitForLoop);rowNumber++)
        {
            for(var  colNumber = 0;(colNumber<D-1 && !exitForLoop);colNumber++)
            {
                if(rowOrColumnWise)
                {
                    indexPre = rowNumber*D+colNumber;
                    indexNext = rowNumber*D+colNumber+1;
                }
                else
                {
                    indexPre = colNumber*D+rowNumber;
                    indexNext = indexPre+D;
                }

                if((this.Tiles[indexPre] == this.Tiles[indexNext]) && this.Tiles[indexPre])
                {
                    this.arrowDirection = initialDirection + Math.random() % 2;
                    exitForLoop = true;
                }else
                if((this.Tiles[indexPre] !=0 && this.Tiles[indexNext] == 0))
                {
                    this.arrowDirection = initialDirection+1;
                    exitForLoop = true;
                }else if((this.Tiles[indexPre] ==0 && this.Tiles[indexNext] != 0))
                {
                    this.arrowDirection = initialDirection;
                    exitForLoop = true;
                }
            }
        }
        return exitForLoop;
    },

    gameOverMenuBtns : function(){
        cc.eventManager.removeListener(this.listener);
        if (this.hintArrowSprite) {
            this.hintArrowSprite.removeFromParent(true);
        }
        // jioGameSDK.showAd(kJioAdsID, kGamePackage);
        this.unschedule(this.helpArrowScheduled);
        this.gameOverBase.setVisible(true);
        localStorage.setItem(kKeyIsHome,false);
        Utility.incrementCurrentGamesPlayed();

        if (gameType == GamePlayType.kSimpleGamePlay) {
            if (this.scoreValue > Utility.getHighScore()) {
                Utility.setHighScore(this.scoreValue);
            }
            this.scoreLabel.setString("Score - " + this.scoreValue);
            this.highScoreLabel.setString("Best Score - " + Utility.getHighScore());
            this.scoreLabel.setVisible(true);
            this.highScoreLabel.setVisible(true);
        }

        var homeButton = new  cc.MenuItemSprite(Utility.getSpriteFromCache(kSpriteHome), Utility.getSpriteFromCache(kSpriteHome), this.menuCallback,this);
        homeButton.setScale(1.5);
        homeButton.setTag(kTagHomeBtn);


        var leaderBoardBtn = new  cc.MenuItemSprite(Utility.getSpriteFromCache(kSpriteLeaderBoard), Utility.getSpriteFromCache(kSpriteLeaderBoard), this.menuCallback,this);
        leaderBoardBtn.setTag(kTagLeaderBoardBtn);

        var restartBtn = new  cc.MenuItemSprite(Utility.getSpriteFromCache(kSpriteRefresh), Utility.getSpriteFromCache(kSpriteRefresh), this.menuCallback,this);
        restartBtn.setScale(1.5);
        restartBtn.setTag(kTagRestartBtn);


        var challengeBtn;
        var  challenge;
        if (this.isWinCalled) {
            challengeBtn = new  cc.MenuItemSprite(Utility.getSpriteFromCache(kSpriteChallengeComplete), Utility.getSpriteFromCache(kSpriteChallengeComplete), this.menuCallback,this);
            challengeBtn.setTag(kTagChallengeComplete);
            challenge = "Next Challenge";
            Utility.setUndoCount( 2);
        }else{
            challengeBtn = new  cc.MenuItemSprite(Utility.getSpriteFromCache(kSpriteChallengeFailed), Utility.getSpriteFromCache(kSpriteChallengeFailed), this.menuCallback,this);
            challengeBtn.setTag(kTagChallengeFail);
            challenge = "Retry";
        }

        var menu5;
        if (gameType == GamePlayType.kSimpleGamePlay) {
            menu5 = new cc.Menu(homeButton, restartBtn);
            menu5.alignItemsHorizontallyWithPadding(this.gameOver.width * 0.2);
        }else{
            menu5 = new cc.Menu(homeButton);
            menu5.alignItemsHorizontallyWithPadding(this.gameOver.width * 0.1);

            challengeBtn.setPosition(cc.p(this.gameOver.width * 0.5, this.gameOver.height * 0.5));

            var challengeText = new cc.LabelTTF(challenge, res.kGameOverFont, 40);
            challengeText.setPosition(cc.p(this.gameOver.getContentSize().width * 0.5, this.gameOver.getContentSize().height * 0.3));
            challengeText.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);
            this.gameOver.addChild(challengeText);

            var challengeMenu = new cc.Menu(challengeBtn);
            challengeMenu.setPosition(cc.p(0,0));
            this.gameOver.addChild(challengeMenu);
        }

        menu5.setPosition(cc.p(this.gameOver.width * 0.49,this.gameOver.height * 0.15));
        menu5.setTag(kGameOverMenu);
        this.gameOver.addChild(menu5);
    },


    showAlertWithTitleUndo : function(){
        cc.director.resume();
        var layerNode = new cc.LayerColor(cc.color.BLACK, this.winSize.width, this.winSize.height);
        layerNode.setTag(2000);
        layerNode.setOpacity(200);
        this.addChild(layerNode, this.getLocalZOrder() + 200);

        var fbShareBoard;

        fbShareBoard = Utility.getSpriteFromCache(kSpritePauseLayerBase);
        fbShareBoard.setScale(2.0); //WORKING
        fbShareBoard.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.5));
        fbShareBoard.setTag(kTagFBShareBoard);
        layerNode.addChild(fbShareBoard,12000);

        var  str1 = ("Game Over!");
        Utility.createLabel(str1 ,res.kGameOverFont  , cc.p(fbShareBoard.getContentSize().width*0.5,fbShareBoard.getContentSize().height*0.8) ,fbShareBoard , 0.4, 22);

        var  str2 = "You have " +  Utility.getCurrentUndoCount() +  " undo left. \nDo you wish to undo your last move?";
        var gameOverDescription = Utility.createLabel(str2 ,res.kGameOverFont  , cc.p(fbShareBoard.getContentSize().width * 0.5,fbShareBoard.getContentSize().height*0.5) ,fbShareBoard , 0.2, 22);
        gameOverDescription.setScale(0.7);
        var yesText = new cc.LabelTTF("Yes", res.kGameOverFont, 25);
        yesText.setColor(cc.color(Utility.getRedColor(), Utility.getGreenColor(), Utility.getBlueColor()));
        var yes = new cc.MenuItemLabel(yesText, this.menuCallback, this);
        yes.setTag(kTagForUndo);

        var noText = new cc.LabelTTF("No", res.kGameOverFont, 25);
        noText.setColor(cc.color(Utility.getRedColor(), Utility.getGreenColor(), Utility.getBlueColor()));
        var no =new  cc.MenuItemLabel(noText, this.menuCallback, this);
        no.setTag(kTagForGameOver);
        var alertMenu = new cc.Menu(no, yes);
        alertMenu.setPosition(cc.p(fbShareBoard.getContentSize().width * 0.5, fbShareBoard.getContentSize().height * 0.2));
        alertMenu.alignItemsHorizontallyWithPadding(fbShareBoard.getContentSize().width * 0.3);
        fbShareBoard.addChild(alertMenu);
    },

    addFBShareWithoutReward : function(){
        if (this.gameOver.getChildByTag(kGameOverMenu))
            this.gameOver.getChildByTag(kGameOverMenu).setEnabled(false);

        this.scoreLabel.setOpacity(0);
        this.highScoreLabel.setOpacity(0);
        var layerNode = new cc.LayerColor(cc.color.BLACK, this.winSize.width, this.winSize.height);
        layerNode.setTag(kTagForLayer);
        layerNode.setOpacity(200);
        this.addChild(layerNode, this.getLocalZOrder() + 200);

        var fbShareBoard;
        var get;

        fbShareBoard = Utility.getSpriteFromCache(kSpritePauseLayerBase);
        fbShareBoard.setPosition(cc.p(this.winSize.width *0.5, this.winSize.height *0.5));
        fbShareBoard.setTag(kTagFBShareBoard);
        layerNode.addChild(fbShareBoard,12000);

        fbShareBoard.setScale(1.0);
        fbShareBoard.runAction(new cc.Sequence(new cc.ScaleTo(0.2,1.15),new cc.ScaleTo(0.1,0.9),new cc.ScaleTo(0.1,1)));

        get =  Utility.createLabel(this.strTitleFacebookBrag ,res.kGameOverFont, cc.p(fbShareBoard.getContentSize().width*0.5,fbShareBoard.getContentSize().height*0.79), fbShareBoard , 0.3, 18);

        var  str1 = ("Brag about it on Facebook");
        Utility.createLabel(str1 ,res.kGameOverFont  , cc.p(fbShareBoard.getContentSize().width*0.5,fbShareBoard.getContentSize().height*0.55) ,fbShareBoard , 0.2, 18);

        if (this.isGameOver) {
            get.setPosition(cc.p(fbShareBoard.getContentSize().width*0.28,fbShareBoard.getContentSize().height*0.79));
            Utility.createLabel(this.stringFacebookBrag ,res.kGameOverFont, cc.p(fbShareBoard.getContentSize().width*0.7,fbShareBoard.getContentSize().height*0.79), fbShareBoard , 0.3, 18);

            var highestColorImage = Utility.getSpriteFromCache("#ColorTile.png");
            highestColorImage.setPosition(cc.p(fbShareBoard.getContentSize().width*0.5,fbShareBoard.getContentSize().height*0.79));
            fbShareBoard.addChild(highestColorImage);
            highestColorImage.setColor(this.getHighestColor);
            highestColorImage.setScale(0.3);
        }else{
            Utility.createLabel(this.stringFacebookBrag ,res.kGameOverFont, cc.p(fbShareBoard.getContentSize().width*0.5,fbShareBoard.getContentSize().height*0.65), fbShareBoard , 0.2, 18);
        }
        var rewardCloseBtn = new cc. MenuItemSprite(Utility.getSpriteFromCache(kSpriteClose),Utility.getSpriteFromCache(kSpriteClose),this.menuCallback,this);
        rewardCloseBtn.setTag(kTagRewardCloseBtn);
        rewardCloseBtn.setScale(.95);

        var menuRewardClose = new cc.Menu(rewardCloseBtn);
        menuRewardClose.setPosition(fbShareBoard.getContentSize().width *0.93,fbShareBoard.getContentSize().height *0.88);
        fbShareBoard.addChild(menuRewardClose);
    },

    checkForFackBookBrag : function(){
        this.gameOverMenuBtns();

        this.strTitleFacebookBrag = ("New color");
        this.stringFacebookBrag = "achieved!";
        if (localStorage.getItem(kBrownFirstTimeCome) && this.highestColorInGame == ColorType.kBrownColor) {
            this.addFBShareWithoutReward();
            localStorage.setItem(kBrownFirstTimeCome, false);
        }else if (localStorage.getItem(kParrotFirstTimeCome) && this.highestColorInGame == ColorType.kParrotColor) {
            this.addFBShareWithoutReward();
            localStorage.setItem(kParrotFirstTimeCome, false);
        }else if (localStorage.getItem(kSkyBlueFirstTimeCome) && this.highestColorInGame == ColorType.kSkyBlueColor) {
            this.addFBShareWithoutReward();
            localStorage.setItem(kSkyBlueFirstTimeCome, false);
        }else if (localStorage.getItem(kBlueFirstTimeCome) && this.highestColorInGame == ColorType.kBlueColor) {
            this.addFBShareWithoutReward();
            localStorage.setItem(kBlueFirstTimeCome, false);
        }else if (localStorage.getItem(kGreenFirstTimeCome) && this.highestColorInGame == ColorType.kGreenColor) {
            this.addFBShareWithoutReward();
            localStorage.setItem(kGreenFirstTimeCome, false);
        }else if (localStorage.getItem(kNewColorFirstTimeCome) && this.highestColorInGame == ColorType.kNewColor) {
            this.addFBShareWithoutReward();
            localStorage.setItem(kNewColorFirstTimeCome, false);
        }
    },


    setNetworkAvilable : function(sender, value){

        //if (Utility.isNetworkLayerAdded) {
        //    Utility.isNetworkLayerAdded = false;
        //    internetPopup.removeAllChildren();
        //    internetPopup.removeFromParent(true);
        //    gameSceneAdded();
        //}else{
        //    gameSceneAdded();
        //}
    },

    gameSceneAdded : function(){
        if (this.isWinCalled) {
            if (Utility.getChallengeNo() < 61){
                this.gameMenu.setEnabled(true);
                this.isButtonClickedInGame = true;
                this.isButtonClickedInGame = true;
                cc.director.resume();
                cc.audioEngine.playEffect(res.kSoundButtonPressed, false);
                cc.director.runScene(new  GameScene());
            }else{
                alert("You have completed all the challenges.", "Congratulation!");
            }

        }else{
            this.gameMenu.setEnabled(true);
            this.isButtonClickedInGame = true;
            cc.director.resume();
            cc.audioEngine.playEffect(res.kSoundButtonPressed, false);
            cc.director.runScene(new  GameScene());
        }
    },

    setNetworkUnavilable : function(sender, value){
//    if (Utility.isNetworkLayerAdded) {
//        internetPopup.refreshBtn.setEnabled(true);
//        internetPopup.refreshBtn.setVisible(true);
//        internetPopup.internetCheck.setVisible(false);
//    }else{
//        ((Menu*)getChildByTag(kGameOverMenu)).setEnabled(false);
//        internetPopup = PopUpWithoutNetworkLayer::create();
//        addChild(internetPopup);
//    }
    },


    addTickOnColor : function(i){
        var  tick = new cc.Sprite("#tick.png");
        tick.setPosition(cc.p(this.colorImage[i].getContentSize().width * 0.5, this.colorImage[i].getContentSize().height * 0.5));
        this.colorImage[i].addChild(tick);
    },




    OnExit : function(){
        this.removeAllChildren(true);
        if (this.listener){
            cc.eventManager.removeListener(this.listener);
        }
        this._super();

    }

});








GameScene  = cc.Scene.extend( {
    ctor : function(){
        this._super();
        var layer = new GameLayer();
        this.addChild(layer);
        layer.init();
    }

});
