/**
 * Created by vinod on 09/05/16.
 */
var GameOverLayer = cc.Layer.extend({

    isShareFacebookWithoutReward : false,
    isShareFacebookWithReward : false,
    gameLayer : null,
    bg : null,
    winSize  : null,
    restartBtn : null,
    homeBtn : null,
    fbRewardAdded : null,
    fbShareBoard : null,
    get : null,
    description: null,
    shareFbBtn : null,
    rewardCloseBtn : null,

    initWithLevel : function (gameLayer) {

        this.winSize = cc.winSize;
        isHome = false;
        CMUtility.setCurrentSpiderCount(0);
        CMUtility.setTotalGame(CMUtility.getTotalGame() + 1);
        CMUtility.incrementCurrentGamesPlayed();

        this.gameLayer = gameLayer;
        if (CMUtility.getNightModeOn()) {
            this.bg = new cc.Sprite(res.gameBlur_night);
        }else{
            this.bg = new cc.Sprite(res.gameBlur_day);
        }

        this.bg.setPosition(this.winSize.width * 0.5, this.winSize.height * 0.5);
        this.addChild(this.bg);

        var gameLogoBg = new cc.Sprite("#gameLogo.png");
        gameLogoBg.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.75));
        this.addChild(gameLogoBg);

        var board = new cc.Sprite("#board.png");
        board.setScale(1.25);
        board.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.45));
        this.addChild(board,1);

        var labelScore = new cc.LabelTTF(""+CMUtility.getScore(), kTagTrebuchetFont, 40);
        labelScore.setPosition(cc.p(board.getContentSize().width * 0.5, board.getContentSize().height * 0.95));
        labelScore.setAnchorPoint(cc.p(0.5, 1));
        board.addChild(labelScore,2);

        //JIO SDK Initialisation
        var labelBestScore;
        if (!CMUtility.getGameMode()){
            labelBestScore  = new cc.LabelTTF(""+CMUtility.getBestScore(), kTagTrebuchetFont, 25);
            // jioGamesSDK.postScore(CMUtility.getBestScore());
        }else{
            labelBestScore  = new cc.LabelTTF(""+CMUtility.getBestScoreEasy(), kTagTrebuchetFont, 25);
            // jioGamesSDK.postScore(CMUtility.getBestScoreEasy());
        }
        labelBestScore.setAnchorPoint(cc.p(0.5, 0));
        labelBestScore.setPosition(cc.p(board.getContentSize().width * 0.5, board.getContentSize().height * 0.0));
        board.addChild(labelBestScore,2);

        var spiderImg = new cc.Sprite("#up_1_1.png");
        spiderImg.setPosition(cc.p(this.winSize.width * 0.4, this.winSize.height * 0.25));
        this.addChild(spiderImg);

        var spiderKilled = new cc.LabelTTF(""+CMUtility.getSpiderKilled(), kTagTrebuchetFont, 40);
        spiderKilled.setAnchorPoint(cc.p(0,0.5));
        spiderKilled.setPosition(cc.p(this.winSize.width * 0.54, spiderImg.getPositionY()));
        this.addChild(spiderKilled);

        // Adding JioAds
        // jioGamesSDK.showAd(kJioAdsInterestialID, kGamePackage);
        // jioGamesSDK.cacheAd(kJioAdsInterestialID, kGamePackage);
        //END

        this.restartBtn = new cc.MenuItemSprite(
            new cc.Sprite("#restartBtn.png"),
            new cc.Sprite("#restartBtn.png"),
            this.menuCallback, this);

        this.restartBtn.setTag(kTagRestart);

        this.homeBtn = new cc.MenuItemSprite(
            new cc.Sprite("#homeBtn.png"),
            new cc.Sprite("#homeBtn.png"),
            this.menuCallback, this);
        this.homeBtn.setTag(kTagMenu);

        var menu = new cc.Menu(this.restartBtn, this.homeBtn);
        menu.setPosition(cc.p(this.bg.getContentSize().width * 0.5, this.bg.getContentSize().height * 0.3));
        menu.alignItemsHorizontallyWithPadding(this.winSize.width * 0.4);
        this.bg.addChild(menu,1000);

        this.restartBtn.setScale(0);
        this.restartBtn.runAction(CMUtility.getButtonAnimations());

        this.homeBtn.setScale(0);
        this.homeBtn.runAction(CMUtility.getButtonAnimations());

        if (this.gameLayer.score >=50 && this.gameLayer.score >= CMUtility.getBestScore() &&!CMUtility.getGameMode()){
            this.isShareFacebookWithoutReward = true;
            // this.addFBShareWithoutReward();
        }
        if (this.gameLayer.score >= 100 && this.gameLayer.score >= CMUtility.getBestScoreEasy() && CMUtility.getGameMode()){
            this.isShareFacebookWithoutReward = true;
            // this.addFBShareWithoutReward();
        }
        return true;
    },




    menuCallback : function(sender){
        cc.audioEngine.playEffect(res.pvs_button_Sound, false);
        var tag = sender.getTag();
        switch (tag) {
            case kTagMenu:{
                if (this.fbRewardAdded) {
                    return;
                }
                this.animationScaleZero();
                this.runAction(new cc.Sequence(new cc.DelayTime(0.4),new cc.CallFunc(this.callMainMenu, this)));
            } break;

            case kTagRestart:{
                if (this.fbRewardAdded) {
                    return;
                }
                this.animationScaleZero();
                this.runAction(new cc.Sequence(new cc.DelayTime(0.4),new cc.CallFunc(this.callGameLayer, this)));
            } break;
            default:
                break;

        }
    },

    animationScaleZero : function () {
        this.restartBtn.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));
        this.homeBtn.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));
    },

    callMainMenu : function (obj) {
        cc.director.runScene(new MainMenuScene());
    },

    callGameLayer : function(obj){
        cc.director.runScene(new GameScene());

    },
    onEnter : function () {
        this._super();
    },
    onExit : function () {
        this._super();
    },
})
