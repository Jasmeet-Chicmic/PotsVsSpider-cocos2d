/**
 * Created by vinod on 06/05/16.
 */


var MainMenuLayer = cc.Layer.extend({

    mainScreen : null,
    winSize  : null,
    easyModeBtn : null,
    hardmodeBtn : null,
    moreGamesBtn : null,
    themeBtn : null,
    toggleItemSound : null,
    soundOnBtn : null,
    soundOffBtn : null,
    pot_Btn : null,

    init : function () {
        this._super();
        this.winSize = cc.winSize;
        // //JIO SDK INITIALISATION
        jioGamesSDK.showAd(kJioAdsInterestialID, kGamePackage);
        //
        if (cc.audioEngine.isMusicPlaying()) {
            cc.audioEngine.setMusicVolume(CMUtility.getSoundValue());
        }else {
            cc.audioEngine.playMusic(res.pvs_GameMusic_Sound,true);
        }
        console.log(cc.winSize);
        //Code below
        if (CMUtility.getNightModeOn()) {
            this.mainScreen = new cc.Sprite(res.gameBlur_night);
        }else{
            this.mainScreen = new cc.Sprite(res.gameBlur_day);
        }

        //To Check Game is running in browser or in Mobile
        // if (cc.sys.isMobile)
        this.mainScreen.setScale(this.getContentSize().height / this.mainScreen.getContentSize().height);
        // else
        //     this.mainScreen.setScale(this.getContentSize().width / this.mainScreen.getContentSize().width);
        this.mainScreen.setPosition(this.winSize.width * 0.5, this.winSize.height * 0.5);
        this.addChild(this.mainScreen);

        var gameLogoBg = new cc.Sprite("#gameLogo.png");
        var logoScaleFactor = 0.35;
        if (cc.sys.isMobile)
            logoScaleFactor = 0.275;
        gameLogoBg.setScale(this.getContentSize().height * logoScaleFactor / gameLogoBg.getContentSize().height);
        gameLogoBg.setAnchorPoint(cc.p(0.5, 1));
        gameLogoBg.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.95));
        this.addChild(gameLogoBg);

        //Adding MainMenu Button for easy and Hard
        this.easyModeBtn = new cc.MenuItemSprite(new cc.Sprite("#Easy.png"), new cc.Sprite("#Easy.png"), this.menuCallBack, this);
        this.easyModeBtn.setPosition(cc.p(this.getContentSize().width * 0.25, this.getContentSize().height * 0.45));
        this.easyModeBtn.setTag(kTagEasyBtn);

        this.hardmodeBtn = new cc.MenuItemSprite(new cc.Sprite("#Hard.png"), new cc.Sprite("#Hard.png"), this.menuCallBack, this);
        this.hardmodeBtn.setPosition(cc.p(this.winSize.width - this.easyModeBtn.getPositionX(), this.easyModeBtn.getPositionY()));
        this.hardmodeBtn.setTag(kTagHardBtn);

        var menuMode = new cc.Menu(this.easyModeBtn, this.hardmodeBtn);
        menuMode.setPosition(cc.p(0, 0));
        this.addChild(menuMode);

        this.easyModeBtn.setScale(0);
        this.hardmodeBtn.setScale(0);
        this.easyModeBtn.runAction(CMUtility.getButtonAnimations());
        this.hardmodeBtn.runAction(CMUtility.getButtonAnimations());

        this.pot_Btn = new cc.MenuItemSprite(new cc.Sprite("#pot_Btn.png"), new cc.Sprite("#pot_Btn.png"), this.menuCallBack, this);
        this.pot_Btn.setPosition(cc.p(this.getContentSize().width * 0.15, this.getContentSize().height * 0.1));
        this.pot_Btn.setTag(kTagPotBtn);

        this.themeBtn = new cc.MenuItemSprite(new cc.Sprite("#themeBtn.png"), new cc.Sprite("#themeBtn.png"), this.menuCallBack, this);
        this.themeBtn.setPosition(cc.p(this.getContentSize().width * 0.5, this.pot_Btn.getPositionY()));
        this.themeBtn.setTag(kTagthemeBtn);

        this.soundOnBtn = new cc.MenuItemSprite(new cc.Sprite("#soundBtn.png"), new cc.Sprite("#soundBtn.png"), this.soundsButtonTapped, this);
        this.soundOffBtn = new cc.MenuItemSprite(new cc.Sprite("#soundOffBtn.png"), new cc.Sprite("#soundOffBtn.png"), this.soundsButtonTapped, this)

        this.toggleItemSound = new cc.MenuItemToggle(this.soundOnBtn);
        this.toggleItemSound.setPosition(cc.p(this.getContentSize().width - this.pot_Btn.getPositionX(), this.pot_Btn.getPositionY()));
        this.toggleItemSound.addSubItem(this.soundOffBtn);
        this.toggleItemSound.setCallback(this.soundsButtonTapped, this);
        var valueOfSoundKey = CMUtility.getSoundValue();
        this.toggleItemSound.setSelectedIndex(valueOfSoundKey ? 0 : 1);


        var menuGoogle = new cc.Menu(this.pot_Btn, this.themeBtn, this.toggleItemSound);
        menuGoogle.setPosition(cc.p(0, 0));
        this.addChild(menuGoogle);

        this.themeBtn.setScale(0);
        this.themeBtn.runAction(CMUtility.getButtonAnimations());

        this.toggleItemSound.setScale(0);
        this.toggleItemSound.runAction(CMUtility.getButtonAnimations());

        this.pot_Btn.setScale(0);
        this.pot_Btn.runAction(CMUtility.getButtonAnimations());

        this.helpBtn = new cc.MenuItemSprite(new cc.Sprite("#helpBtn.png"), new cc.Sprite("#helpBtn.png"), this.menuCallBack, this);
        this.helpBtn.setTag(kTagHelpBtn);
        this.helpBtn.setScale(0);
        this.helpBtn.runAction(CMUtility.getButtonAnimations());

        var menu = new cc.Menu(this.helpBtn);
        menu.setPosition(cc.p(this.winSize.width * 0.92, this.winSize.height * 0.95));
        this.addChild(menu,10);

        return true;
    },

    onEnter : function () {
        this._super();
        //Code below
    },
    SetBtnRunActions : function () {
        this.themeBtn.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));
        this.toggleItemSound.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));
        this.easyModeBtn.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));
        this.hardmodeBtn.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));
        this.pot_Btn.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));
        this.helpBtn.runAction(new cc.Sequence(new cc.ScaleTo(0.1,1.15), new cc.ScaleTo(0.3,0)));

        this.runAction(new cc.Sequence(new cc.DelayTime(0.4), new cc.CallFunc(this.callGameLayer, this)));
    },
    //Menucall Back Method

    callGameLayer : function (sender) {
        var firstTimePlayValue = parseInt(localStorage.getItem(kKeyCallHelpFirstTimePlayed)) || 0;
        if(firstTimePlayValue){
            localStorage.setItem(kKeyCallHelpFirstTimePlayed, 1);
            localStorage.setItem(kKeyCallHelp, 1);
            cc.director.runScene(new TutorialScene());
        }else{
            cc.director.runScene(new GameScene());
        }

    },

    menuCallBack : function (sender) {

        if (CMUtility.getSoundValue()) {
            cc.audioEngine.playEffect(res.pvs_button_Sound, false);
        }

        var tag = sender.getTag();

        switch (tag) {
            case kTagEasyBtn:{
                CMUtility.setGameMode(1);
                this.SetBtnRunActions();
            } break;

            case kTagHardBtn:{

                CMUtility.setGameMode(0);
                this.SetBtnRunActions();

            } break;

            case kTagPotBtn:{
                cc.director.runScene(new PotScene());
            }
                break;

            case kTagthemeBtn:{

                CMUtility.setNightModeOn();

                var temp;
                if(CMUtility.getNightModeOn()){
                    temp = new cc.Sprite(res.gameBlur_night);
                }else{
                    temp = new cc.Sprite(res.gameBlur_day);
                }
                this.mainScreen.setTexture(temp.getTexture());
            }
                break;

            case kTagMoreGamesBtn:{
                window.open("https://www.chicmic.in/game-portfolio/");
            }
                break;

            case kTagHelpBtn:{
                localStorage.setItem(kKeyCallHelp, 0);
                cc.director.runScene(new TutorialScene());
            }

            default:
                break;
        }
    },

    soundsButtonTapped : function (sender) {
        var toggleItem = sender;
        if (toggleItem.getSelectedIndex() == 1) {

            CMUtility.setSoundValue(0);
            cc.audioEngine.setMusicVolume(0);
            cc.audioEngine.pauseMusic();
            cc.audioEngine.setEffectsVolume(0);
            cc.audioEngine.pauseAllEffects();


        } else {
            CMUtility.setSoundValue(1);
            cc.audioEngine.setMusicVolume(1);
            cc.audioEngine.resumeMusic();
            cc.audioEngine.setEffectsVolume(1);
            cc.audioEngine.resumeAllEffects();
        }

    },

    onExit : function () {

        //Code Above
        this._super();
    }
})



var MainMenuScene = cc.Scene.extend ({
  onEnter : function () {
      this._super();

      var layer = new MainMenuLayer();
      layer.init();
      this.addChild(layer);
  }
})
