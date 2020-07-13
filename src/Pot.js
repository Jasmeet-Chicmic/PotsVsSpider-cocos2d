/**
 * Created by vinod on 06/05/16.
 */

kScrollBarGap    =          0.12

var PotLayer = cc.Layer.extend({

    noOflevelsInScrollLayer : null,
    tag : null,
    isPotUnlocked : null,
    mainScreen : null,
    winSize : null,
    noOfSpidersCollectedLabel : null,
    scrollView : null,
    spiderImgInPotsBtn : null,
    scoreText : null,
    init : function () {
        this._super();
        if(CMUtility.getSoundValue()){
            cc.audioEngine.resumeMusic();
        }

        this.winSize = cc.winSize;

        // UserDefault::getInstance().setBoolForKey(KKeyPlayStarted, true);

        this.noOflevelsInScrollLayer  = 25;
        this.tag = 1;
        this.isPotUnlocked = false;

        if (CMUtility.getNightModeOn()) {
            this.mainScreen = new cc.Sprite(res.gameBlur_night);

        }else{
            this.mainScreen = new cc.Sprite(res.gameBlur_day);
        }

        this.addScrollView();

        this.mainScreen.setPosition(this.winSize.width * 0.5, this.winSize.height * 0.5);
        this.mainScreen.setScale(this.winSize.height / this.mainScreen.getContentSize().height);
        this.addChild(this.mainScreen);


        var backBtn =  new cc.MenuItemSprite(new cc.Sprite("#backBtn.png"), new cc.Sprite("#backBtn.png"), this.menuCallBack, this);
        backBtn.setAnchorPoint(cc.p(0, 0.5));
        backBtn.setTag(kTagBack);

        var topBarPositionInY = this.winSize.height * 0.92;
        var menuBack = new cc.Menu(backBtn);
        menuBack.setPosition(cc.p(this.winSize.width * 0.05, topBarPositionInY));
        this.addChild(menuBack,1001);


        var potsTitle = new cc.Sprite("#PotsTitle.png");
        potsTitle.setPosition(cc.p(this.winSize.width * 0.485, topBarPositionInY));
        potsTitle.setScale(this.winSize.width * 0.4 / potsTitle.getContentSize().width);
        this.addChild(potsTitle);

        // var potLabel = new cc.LabelTTF("Pots", kTagTrebuchetFont, 70);
        // potLabel.setPosition(cc.p(this.winSize.width * 0.475, topBarPositionInY));
        // this.addChild(potLabel);


        var yellowBtn = new cc.Sprite("#yellowBg.png");
        yellowBtn.setPosition(cc.p(this.winSize.width * 0.95, topBarPositionInY));
        yellowBtn.setAnchorPoint(cc.p(1, 0.5));
        if (cc.sys.isMobile)
            yellowBtn.setScale(1.0);
        else
            yellowBtn.setScale(1.5);
        this.addChild(yellowBtn);

        var spiderImg = new cc.Sprite("#spider_White.png");
        spiderImg.setPosition(cc.p(yellowBtn.getContentSize().width * 0.2, yellowBtn.getContentSize().height * 0.5));
        yellowBtn.addChild(spiderImg);

        this.noOfSpidersCollectedLabel = new cc.LabelTTF(""+CMUtility.getSpiderKilled(), kTagTrebuchetFont, 20);
        this.noOfSpidersCollectedLabel.setPosition(cc.p(yellowBtn.getContentSize().width * 0.65, yellowBtn.getContentSize().height * 0.4));
        this.noOfSpidersCollectedLabel.setColor(cc.color(0,0,0));
        yellowBtn.addChild(this.noOfSpidersCollectedLabel);
        return true;
    },

    onEnter : function () {
        this._super();
    },

    addScrollView : function () {
        var noOfLevels = 25;
        var dummyLayer = new cc.Layer();
        dummyLayer.setContentSize(cc.size(this.winSize.width, this.winSize.height * 0.625));
        dummyLayer.setPosition(cc.p(0, this.winSize.height * 0.05));
        this.addChild(dummyLayer,1000);


        this.scrollView = new cc.ScrollView();
        var deltaScrollGap = 0.006;
        var width = 0;
        var viewWidth = this.winSize.width * 1.0;
        var viewHeight = this.winSize.height * 0.8;
        this.scrollView.setViewSize(cc.size(viewWidth , viewHeight));
        this.scrollView.setContentSize(cc.size(this.winSize.width, this.winSize.height  * 0.94 * (kScrollBarGap + deltaScrollGap) * noOfLevels/*number of elements*/));
        this.scrollView.setPosition(cc.p(width, 0));
        this.scrollView.setContentOffset(cc.p(0.0, -(this.winSize.height * 0.94 * (kScrollBarGap + deltaScrollGap) * noOfLevels -  viewHeight)));
        this.scrollView.setDirection(cc.SCROLLVIEW_DIRECTION_VERTICAL);
        this.scrollView.setTouchEnabled(true);
        this.scrollView.setVisible(true);
        dummyLayer.addChild(this.scrollView);

        var potName = 1;
        for(var i = 1; i <= 25 ; i++){
            for (var j =1; j <= 2; j++) {

                if(potName > 45)
                    continue;

                var potsBtn = new cc.MenuItemSprite(new cc.Sprite("#potsBtn.png"), new cc.Sprite("#potsBtn.png"), this.menuCallBackBtnSelect, this);
                potsBtn.setScale(1.3);
                var pot;
                pot = new cc.Sprite("#pot_"+potName+".png");
                pot.setScale(0.7);
                potsBtn.setTag(potName);
                pot.setPosition(cc.p(potsBtn.getContentSize().width * 0.5, potsBtn.getContentSize().height * 0.5));
                potsBtn.addChild(pot);
                pot.setTag(111);

                var menuPot = new cc.Menu(potsBtn);
                menuPot.setPosition(cc.p(this.winSize.width * 0.24 + (j - 1) * this.winSize.width * 0.52, this.winSize.height * (kScrollBarGap + deltaScrollGap) * ((noOfLevels-1) - i)));


                if(CMUtility.getPotAvailable(potName) == false && potName >1){
                    var yellowStrip = new cc.Sprite("#potsBtnYellow.png");
                    yellowStrip.setPosition(potsBtn.getContentSize().width * 0.5, potsBtn.getContentSize().height * 0.5);
                    yellowStrip.setTag(180);
                    potsBtn.addChild(yellowStrip);
                    this.spiderImgInPotsBtn = new cc.Sprite("#spider_White.png");
                    this.spiderImgInPotsBtn.setPosition(cc.p(yellowStrip.getContentSize().width * 0.2, yellowStrip.getContentSize().height * 0.5));
                    // this.spiderImgInPotsBtn.setScale(0.8);
                    yellowStrip.addChild(this.spiderImgInPotsBtn);

                    var dict = cc.loader.getRes(res.NoOfSpiders);
                    var cost = dict["Spider"+potName];

                    this.scoreText = new cc.LabelTTF(""+cost, kTagTrebuchetFont, 20);
                    this.scoreText.setPosition(cc.p(yellowStrip.getContentSize().width * 0.6, yellowStrip.getContentSize().height * 0.5));
                    this.scoreText.setColor(cc.color(0,0,0));
                    yellowStrip.addChild(this.scoreText);
                    pot.setVisible(false);

                }
                this.scrollView.addChild(menuPot,100);
                potName++;
            }
        }


    },

    menuCallBack : function (sender) {

        if (CMUtility.getSoundValue()) {
            cc.audioEngine.playEffect(res.pvs_button_Sound, false);
        }

        var tag = sender.getTag();
        switch (tag) {
            case kTagBack:
                cc.director.runScene(new MainMenuScene());
                break;

            default:
                break;
        }

    },
    menuCallBackBtnSelect : function (sender) {
        if (CMUtility.getSoundValue()) {
            cc.audioEngine.playEffect(res.pvs_button_Sound, false);
        }
        var tag  = sender.getTag();

        if (tag <= 45) {

            if(CMUtility.getPotAvailable(tag)|| tag ==1){
                localStorage.setItem(kKeyCurrentPot, tag);
                cc.director.runScene(new GameScene());
            }else{
                var dict = cc.loader.getRes(res.NoOfSpiders);
                var cost = dict["Spider"+tag];

                if (cost <= CMUtility.getSpiderKilled() && CMUtility.getPotAvailable() == 0) {
                    var menuitem = sender;
                    var spiderImg = menuitem.getChildByTag(180);
                    spiderImg.setVisible(false);

                    var potTag = menuitem.getChildByTag(111);
                    potTag.setVisible(true);

                    cc.audioEngine.playEffect(res.pvs_potpurchase_Sound, false);
                    CMUtility.setPotAvailable(tag);
                    CMUtility.setSpiderKilled(-cost);
                    this.noOfSpidersCollectedLabel.setString(""+CMUtility.getSpiderKilled());

                    localStorage.setItem(kKeyCurrentPot, tag);
                    var potcountValue = parseInt(localStorage.getItem(kkeyPotsCount)) || 0;
                    localStorage.setItem(kkeyPotsCount, potcountValue + 1);

                } else {
                    window.alert("You don't have sufficient spiders to unlock this pot.");
                }
            }

        }

    },
    onExit : function () {
        this._super();
    }

})

var PotScene = cc.Scene.extend({
    onEnter : function () {
        this._super()
        var layer = new PotLayer();
        layer.init();
        this.addChild(layer);
    }
})
