/**
 * Created by vinod on 06/05/16.
 */

var TutorialLayer = cc.LayerColor.extend({
  count: null,
  counter: null,
  tut: null,
  winSize: null,
  touchLocationBegin: null,
  touchLocationEnd: null,
  listener: null,
  init: function () {
    this._super();
    this.winSize = cc.winSize;
    if (CMUtility.getSoundValue()) {
      cc.audioEngine.setMusicVolume(1.0);
      cc.audioEngine.resumeMusic();
    }
    this.setColor(cc.color(24, 24, 24));
    this.count = 0;
    this.counter = 1;

    var mainScreen = new cc.Sprite(res.gameBlur_day);
    if (CMUtility.getNightModeOn()) {
      mainScreen = new cc.Sprite(res.gameBlur_night);
    }
    mainScreen.setScale(
      this.getContentSize().height / mainScreen.getContentSize().height
    );
    mainScreen.setPosition(this.winSize.width * 0.5, this.winSize.height * 0.5);
    this.addChild(mainScreen);

    this.tut = new cc.Sprite(res.tutorial_1);
    this.tut.setScale(
      this.getContentSize().width / this.tut.getContentSize().width
    );
    this.tut.setPosition(
      cc.p(this.winSize.width * 0.5, this.winSize.height * 0.5)
    );
    this.addChild(this.tut);

    var closeBtn = new cc.MenuItemSprite(
      new cc.Sprite("#closeBtn.png"),
      new cc.Sprite("#closeBtn.png"),
      this.menuCallBack,
      this
    );
    closeBtn.setScale(1.2);
    closeBtn.setTag(kTagCloseBtn);

    var menuClose = new cc.Menu(closeBtn);
    menuClose.setPosition(
      this.winSize.width - this.winSize.width * 0.09,
      this.winSize.height - this.winSize.height * 0.05
    );
    this.addChild(menuClose);

    var nextBtn = new cc.MenuItemSprite(
      new cc.Sprite("#nextBtn.png"),
      new cc.Sprite("#nextBtn.png"),
      this.menuCallBack,
      this
    );
    nextBtn.setTag(kTagNextBtn);

    nextBtn.runAction(
      new cc.RepeatForever(
        new cc.Sequence(new cc.FadeOut(0.5), new cc.FadeIn(0.5))
      )
    );
    var menuNext = new cc.Menu(nextBtn);
    menuNext.setPosition(this.winSize.width * 0.9, this.winSize.height * 0.05);
    this.addChild(menuNext);
    menuNext.setEnabled(false);
    menuNext.setVisible(false);

    var arrowLeftBtn = new cc.MenuItemSprite(
      new cc.Sprite(res.arrow_left),
      new cc.Sprite(res.arrow_left),
      this.menuCallBack,
      this
    );
    arrowLeftBtn.setScale(-0.1);

    arrowLeftBtn.setTag(KTagArrowLeft);
    var menuArrowLeft = new cc.Menu(arrowLeftBtn);
    menuArrowLeft.setPosition(
      this.winSize.width * 0.95,
      this.winSize.height * 0.5
    );
    this.addChild(menuArrowLeft);

    var arrowLeftBtn = new cc.MenuItemSprite(
      new cc.Sprite(res.arrow_left),
      new cc.Sprite(res.arrow_left),
      this.menuCallBack,
      this
    );
    arrowLeftBtn.setScale(-0.1);

    arrowLeftBtn.setTag(KTagArrowLeft);
    var menuArrowLeft = new cc.Menu(arrowLeftBtn);
    menuArrowLeft.setPosition(
      this.winSize.width * 0.95,
      this.winSize.height * 0.5
    );
    this.addChild(menuArrowLeft);

    var arrowRightBtn = new cc.MenuItemSprite(
      new cc.Sprite(res.arrow_left),
      new cc.Sprite(res.arrow_left),
      this.menuCallBack,
      this
    );
    arrowRightBtn.setScale(0.1);

    arrowRightBtn.setTag(KTagArrowRight);
    var menuArrowRight = new cc.Menu(arrowRightBtn);
    menuArrowRight.setPosition(
      this.winSize.width - this.winSize.width * 0.95,
      this.winSize.height * 0.5
    );
    this.addChild(menuArrowRight);
    this.addTouchEvents();
    CMUtility.setIsOldUser(true);
    return true;
  },

  onEnter: function () {
    this._super();
  },

  moveLeft: function () {
    if (this.counter == 1) {
      cc.eventManager.removeListener(this.listener);
      cc.director.runScene(new MainMenuScene());
    }

    if (this.counter > 1) {
      this.counter = this.counter - 1;
      var image;
      if (this.counter == 1) {
        image = new cc.Sprite(res.tutorial_1);
      } else if (this.counter == 2) {
        image = new cc.Sprite(res.tutorial_2);
      }
      this.tut.setTexture(image.getTexture());
    }
  },

  moveRight: function () {
    if (this.counter == 2) {
      cc.eventManager.removeListener(this.listener);
      var keyHelp = parseInt(localStorage.getItem(kKeyCallHelp)) || 0;
      if (keyHelp) {
        // cc.director.runScene(new GameScene());
      } else {
        cc.director.runScene(new MainMenuScene());
      }
      return;
    }
    this.counter = this.counter + 1;
    var image;
    if (this.counter == 1) {
      image = new cc.Sprite(res.tutorial_1);
    } else if (this.counter == 2) {
      image = new cc.Sprite(res.tutorial_2);
    }
    this.tut.setTexture(image.getTexture());
  },

  addTouchEvents: function () {
    this.listener = cc.EventListener.create(
      {
        event: cc.EventListener.TOUCH_ONE_BY_ONE,

        //onTouchBegan event callback function
        onTouchBegan: function (touch, event) {
          if (CMUtility.getSoundValue()) {
            cc.audioEngine.playEffect(res.pvs_button_Sound, false);
          }

          this.touchLocationBegin = touch.getLocationInView();
          // this.touchLocationBegin = this.convertToWorldSpace(this.touchLocationBegin);

          return true;
        },

        onTouchMoved: function (touch, event) {},
        onTouchEnded: function (touch, event) {
          var target = event.getCurrentTarget();

          this.touchLocationEnd = touch.getLocationInView();

          var touchDifference =
            this.touchLocationEnd.x - this.touchLocationBegin.x;

          if (touchDifference > 50) {
            target.moveLeft();
          } else if (touchDifference < 0) {
            target.moveRight();
          }
        },
      },
      this
    );

    this.listener.setSwallowTouches(true);
    cc.eventManager.addListener(this.listener, this);
  },

  menuCallBack: function (sender) {
    if (CMUtility.getSoundValue()) {
      cc.audioEngine.playEffect(res.pvs_button_Sound, false);
    }

    var tag = sender.getTag();
    switch (tag) {
      case kTagNextBtn:
        {
          // count ++;
          // if (count>=2) {
          //     Director::getInstance()->replaceScene(GameLayer::Scene());
          // }else{
          //     tut->setTexture("tut_2.png");
          // }
        }
        break;
      case KTagArrowLeft:
        {
          this.moveRight();
        }
        break;
      case KTagArrowRight:
        {
          this.moveLeft();
        }
        break;
      case kTagCloseBtn: {
        cc.director.getScheduler().setTimeScale(1.0);
        cc.director.getScheduler().resumeTarget(this);
        CMUtility.setCurrentSpiderCount(0);
        cc.director.runScene(new MainMenuScene());
      }
      default:
        break;
    }
  },
  onExit: function () {
    this._super();
  },
});

var TutorialScene = cc.Scene.extend({
  onEnter: function () {
    this._super();

    var layer = new TutorialLayer();
    layer.init();
    this.addChild(layer);
  },
});
