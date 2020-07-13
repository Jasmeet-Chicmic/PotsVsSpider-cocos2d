/**
 * Created by vinod on 09/05/16.
 */


kTagback                    =       1
KTagPause                   =       2

var HUDLayer = cc.Layer.extend({
    gameLayer       :   null,
    spiderLifeArray :   [],
    pauseBtn        :   null,
    menuBtn         :   null,
    winSize         :   null,
    scoreLabel      :   null,
    score           :   0,
    gamePaused      :   false,
    pause           :   null,
    scoreBG         :   null,

    initWithGameLayer : function (gLayerObject) {

        this.winSize = cc.winSize;
        this.gameLayer = gLayerObject;
        this.spiderLifeArray = new Array();

        this.addScore();

        this.pauseBtn = new cc.MenuItemSprite(
            new cc.Sprite("#pauseBtn.png"),
            new cc.Sprite ("#pauseBtn.png"),
            this.menuCallBack, this);
        this.pauseBtn.setTag(KTagPause);
        this.pauseBtn.setAnchorPoint(cc.p(1, 1));
        this.pauseBtn.setScale(0.7);
        this.pauseBtn.setPosition(cc.p(this.winSize.width * 0.95 - this.scoreBG.getContentSize().width, this.scoreBG.getPositionY()))


        console.log("this.winSize.width * 0.95: ", this.winSize.width * 0.95);
        var homeBtn = new cc.MenuItemSprite(
            new cc.Sprite("#homeBtn.png"),
            new cc.Sprite ("#homeBtn.png"),
            this.menuCallBack, this);
        homeBtn.setTag(kTagMenu);
        homeBtn.setAnchorPoint(cc.p(0, 1));
        homeBtn.setScale(0.7);
        homeBtn.setPosition(cc.p(this.winSize.width * 0.05, this.scoreBG.getPositionY()))



        this.menuBtn = new cc.Menu(homeBtn, this.pauseBtn);
        this.menuBtn.setPosition(cc.p(0, 0));
        this.addChild(this.menuBtn);

    },

    addScore : function () {
        this.scoreBG = new cc.Sprite("#White_circle.png");
        this.scoreBG.setPosition(cc.p(this.winSize.width * 0.975, this.winSize.height * 0.98));
        this.scoreBG.setAnchorPoint(cc.p(1, 1));
        this.addChild(this.scoreBG);

        this.scoreLabel = new cc.LabelTTF(""+ this.score, kTagTrebuchetFont, 50);
        this.scoreLabel.setColor(new cc.Color(0,0,0));
        this.scoreLabel.setPosition(cc.p(this.scoreBG.getContentSize().width * 0.5, this.scoreBG.getContentSize().height * 0.45));
        this.scoreBG.addChild(this.scoreLabel);
    },


    CallPauseLayer : function() {
        this.pauseBtn.setVisible(false);
        this.gamePaused = true;

        cc.director.getScheduler().setTimeScale(0.001);
        cc.director.getScheduler().pauseTarget(this);
        cc.director.getScheduler().pauseTarget(this.gameLayer);

        this.pause = new PauseLayer();
        this.pause.init(this.gameLayer, this, this.pauseBtn.getPosition());
        this.gameLayer.IsTapSoundPause = true;
        this.addChild(this.pause, 600);
    },

    removePauseLayer : function() {
        this.gamePaused = false;
        this.pauseBtn.setVisible(true);
        this.pause.removeFromParent(true);

        cc.director.getScheduler().setTimeScale(1.0);
        cc.director.getScheduler().resumeTarget(this);
        cc.director.getScheduler().resumeTarget(this.gameLayer);

        this.gameLayer.IsTapSoundPause = false;
    },

    addGameOverLayer : function() {
        this.gameLayer.isGameOver = true;
        cc.director.getScheduler().pauseTarget(this.gameLayer);

        this.menuBtn.setEnabled(false);
        var gameOver = new GameOverLayer();
        gameOver.initWithLevel(this.gameLayer);
        this.addChild(gameOver,600);
    },
    menuCallBack : function(sender){
    cc.audioEngine.playEffect(res.pvs_button_Sound);

        var tag = sender.getTag();
        switch (tag) {

            case kTagback:
                cc.director.runScene(new MainMenuScene());
                break;

            case KTagPause:
                this.CallPauseLayer();
                break;

            case kTagMenu:
                cc.director.getScheduler().setTimeScale(1.0);
                cc.director.getScheduler().resumeTarget(this);
                cc.director.getScheduler().resumeTarget(this.gameLayer);
                CMUtility.setCurrentSpiderCount(0);
                cc.director.runScene(new MainMenuScene());
                break;

            default:
                break;
        }
    },

    onEnter : function () {
        this._super();
    },

    onExit : function () {
        // this._super();
    }

})
