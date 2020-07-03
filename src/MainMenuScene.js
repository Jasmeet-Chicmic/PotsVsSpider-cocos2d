
var kTagPlayBtn              =   1;
var kTagChallengePlayBtn     =   2;
var  kTagHelpBtn             =   3;
var  kTagFacebookBtn         =   4;



var CMMainMenuLayer = cc.LayerColor.extend({
    soundOffButton : null,
    soundOnButton : null,


    ctor:function() {
    this._super();

},

    init : function(){
        this._super();
        // jioGameSDK.cacheAd(kJioAdsID, kGamePackage);

        var winSize = cc.director.getVisibleSize();
        if(!Utility.getFirstGamePlay()) {
            Utility.setFirstGamePlay(1);
        }

        if(Utility.getHighScore() == null) {
            Utility.setHighScore(0);
        }
        var backgroundImage = new cc.Sprite(res.kSpriteBackground);
        backgroundImage.setPosition(cc.p(winSize.width * 0.5, winSize.height * 0.5));
        backgroundImage.setScale(winSize.width / backgroundImage.getContentSize().width);
        backgroundImage.setColor(cc.color(Utility.getRedColor(),Utility.getGreenColor(),Utility.getBlueColor()));
        this.addChild(backgroundImage);

        var BlackImg = new cc.Sprite(kSpriteLogo);
        BlackImg.setScale(2.0);
        BlackImg.setPosition(cc.p(winSize.width * 0.5, winSize.height * 0.85));
        this.addChild(BlackImg);

        var title = Utility.getSpriteFromCache(kSpriteMainMenuGrid);
        title.setPosition(cc.p(winSize.width * 0.5,winSize.height * 0.575));
        title.setScale(winSize.width * 0.85 / backgroundImage.getContentSize().width)
        this.addChild(title);

        this.soundOnButton = new cc.MenuItemSprite(new cc.Sprite(kSpriteSoundOn), new cc.Sprite(kSpriteSoundOn), this.soundsButtonTapped, this);
        this.soundOnButton.setTag(1);
        this.soundOnButton.setScale(2.0);

        this.soundOffButton = new cc.MenuItemSprite(new cc.Sprite(kSpriteSoundOff),new  cc.Sprite(kSpriteSoundOff), this.soundsButtonTapped, this);
        this.soundOffButton.setTag(1);
        this.soundOffButton.setScale(2.0);

        var toggleItem = new cc.MenuItemToggle(  this.soundOnButton);
        toggleItem.addSubItem(this.soundOffButton);
        toggleItem.setTarget(this.soundsButtonTapped, this);

        if (Utility.getSound() == 1) {
            toggleItem.setSelectedIndex(0);
            Utility.setSound(1);
        } else if (Utility.getSound() ==  0){
            toggleItem.setSelectedIndex(1);
            Utility.setSound(0);
        }else {
            toggleItem.setSelectedIndex(0);
            Utility.setSound(1);
        }
        cc.audioEngine.setEffectsVolume(Utility.getSound());

        var  playBtn = new cc.MenuItemSprite(new cc.Sprite(kSpritePlay), new cc.Sprite(kSpritePlay), this.menuCallback, this);
        playBtn.setTag(kTagPlayBtn);
        playBtn.setScale(2.0);

        var  playBtnChallenge = new cc.MenuItemSprite(new cc.Sprite(kSpritePlayChallenge), new cc.Sprite(kSpritePlayChallenge), this.menuCallback, this);
        playBtnChallenge.setTag(kTagChallengePlayBtn);
        playBtnChallenge.setScale(2.0);

        var  helpBtn = new cc.MenuItemSprite(new cc.Sprite(kSpriteTutorial), new cc.Sprite(kSpriteTutorial), this.menuCallback, this);
        helpBtn.setTag(kTagHelpBtn);
        helpBtn.setScale(2.0);

        var bottomLayer = new cc.Menu(helpBtn, toggleItem);
        bottomLayer.setPosition(cc.p(winSize.width * 0.5, winSize.height * 0.1));
        bottomLayer.alignItemsHorizontallyWithPadding(winSize.width * 0.5);
        this.addChild(bottomLayer);

        var bottomLayer2 = new cc.Menu(playBtn, playBtnChallenge);
        bottomLayer2.setPosition(cc.p(winSize.width * 0.5, winSize.height * 0.3));
        bottomLayer2.alignItemsHorizontallyWithPadding(winSize.width * 0.25);
        this.addChild(bottomLayer2);
    },

    onEnter:function () {
        this._super();
        // jioGameSDK.showAd(kJioAdsID, kGamePackage);
    },

    soundsButtonTapped:function (object) {
        var  toggleItem =  object;
        if (toggleItem.selectedItem() == this.soundOnButton) {
            Utility.setSound(1);

        } else if (toggleItem.selectedItem() == this.soundOffButton) {
            Utility.setSound(0);
        }
        cc.audioEngine.setEffectsVolume(Utility.getSound());
    },

    menuCallback:function(object) {
        cc.audioEngine.playEffect(res.kSoundButtonPressed, false);
        var tag = object.getTag();
        switch (tag) {
            case kTagPlayBtn:{
                if (!Utility.getFirstGamePlay()){
                    Utility.setFirstGamePlay(1);
                    cc.director.runScene(new TutorialScene(true));
                }
                else{
                    gameType = GamePlayType.kSimpleGamePlay;
                    cc.director.runScene(new GameScene());
                }
                break;
            }

            case kTagChallengePlayBtn:
                gameType = GamePlayType.kChallengingGamePlay;
                cc.director.runScene(new GameScene());
                break;

            case kTagFacebookBtn:{
                Utility.postToFacebook("Check out this awesome game!");
            }
                break;

            case kTagHelpBtn:
                cc.director.runScene(new TutorialScene(true));
                break;
        }
    }
});

var CMMainMenuScene = cc.Scene.extend({
    onEnter:function () {
        this._super();
        var layer = new CMMainMenuLayer();
        this.addChild(layer);
        layer.init();
    }
});

