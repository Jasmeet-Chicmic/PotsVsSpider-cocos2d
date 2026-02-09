/**
 * Created by vinod on 06/05/16.
 */

function CMUtility() {}

var isHome;
isHome = false;

var udName;
udName = "";

CMUtility.getNightModeOn = function () {
  var localStorageValue =
    parseInt(localStorage.getItem(kNightModeChecker)) || 0;
  return localStorageValue;
};

CMUtility.setNightModeOn = function () {
  var localStorageValue =
    parseInt(localStorage.getItem(kNightModeChecker)) || 0;
  if (localStorageValue) {
    localStorage.setItem(kNightModeChecker, 0);
  } else {
    localStorage.setItem(kNightModeChecker, 1);
  }
};

CMUtility.toMeters = function (point) {
  return new b2Vec2(point.x / PTM_RATIO, point.y / PTM_RATIO);
};

CMUtility.toPixels = function (point) {
  return b2Vec2(point.x * PTM_RATIO, point.y * PTM_RATIO);
};

CMUtility.addSpriteSheet = function (plistName, pngName) {
  cc.spriteFrameCache.addSpriteFrames(plistName, pngName);
};
CMUtility.setGameMode = function (value) {
  localStorage.setItem(kGameModeDecider, value);
};
CMUtility.getGameMode = function () {
  var localStorageValue = parseInt(localStorage.getItem(kGameModeDecider)) || 0;
  return localStorageValue;
};

CMUtility.setIsOldUser = function (value) {
  localStorage.setItem(kIsOldUser, value);
};

CMUtility.getIsOldUser = function () {
  var localStorageValue = false;
  if (
    localStorage.getItem(kIsOldUser) &&
    localStorage.getItem(kIsOldUser) == "true"
  ) {
    localStorageValue = true;
  }
  return localStorageValue;
};
CMUtility.getSoundValue = function () {
  var value;
  if (localStorage.getItem(kSoundsKey) == null) {
    value = 1;
  } else {
    value = parseInt(localStorage.getItem(kSoundsKey));
    cc.log("value " + value);
  }
  return value;
};

CMUtility.setSoundValue = function (value) {
  localStorage.setItem(kSoundsKey, value);
};

CMUtility.getSpiderKilled = function () {
  var spider = parseInt(localStorage.getItem(kSpiderKilled)) || 0;
  return spider;
};

CMUtility.setSpiderKilled = function (spiderKilled) {
  var spiderAlreadyDead = parseInt(localStorage.getItem(kSpiderKilled)) || 0;
  localStorage.setItem(kSpiderKilled, spiderAlreadyDead + spiderKilled);
};

CMUtility.getCurrentSpiderCount = function () {
  var spiderCount = parseInt(localStorage.getItem(kCurrentSpiderCount)) || 0;
  return spiderCount;
};
CMUtility.setCurrentSpiderCount = function (currentSpiderCount) {
  parseInt(localStorage.setItem(kCurrentSpiderCount, currentSpiderCount));
};

CMUtility.getPotAvailable = function (pot) {
  var keyForPot = "" + kKeyPotAvail + "" + pot;
  cc.log("" + keyForPot);
  var availablePotValue = parseInt(localStorage.getItem(keyForPot)) || 0;
  return availablePotValue;
};

CMUtility.setPotAvailable = function (pot) {
  var keyForPot = "" + kKeyPotAvail + "" + pot;
  localStorage.setItem(keyForPot, 1);
};

CMUtility.getTotalGame = function () {
  var totalGameCount = parseInt(localStorage.getItem(kTotalGame)) || 0;
  return totalGameCount;
};

CMUtility.setTotalGame = function (totalGame) {
  localStorage.setItem(kTotalGame, totalGame);
};

CMUtility.incrementCurrentGamesPlayed = function () {
  var currentGameValue =
    parseInt(localStorage.getItem(kKeyCurrentGamesPlayed)) || 0;
  localStorage.setItem(kKeyCurrentGamesPlayed, currentGameValue + 1);
};

CMUtility.getCurrentGamesPlayed = function () {
  var currentGamePlayed =
    parseInt(localStorage.getItem(kKeyCurrentGamesPlayed)) || 0;

  return currentGamePlayed;
};
CMUtility.getScore = function () {
  var score = parseInt(localStorage.getItem("score")) || 0;
  return score;
};

CMUtility.setScore = function (score) {
  localStorage.setItem("score", score);
};
CMUtility.getBestScore = function () {
  var value = parseInt(localStorage.getItem("Bestscore")) || 0;
  return value;
};

CMUtility.setBestScore = function (bestScore) {
  localStorage.setItem("Bestscore", bestScore);
};

CMUtility.getBestScoreEasy = function () {
  var value = parseInt(localStorage.getItem("BestscoreEasy")) || 0;
  return value;
};

CMUtility.setBestScoreEasy = function (bestScore) {
  localStorage.setItem("BestscoreEasy", bestScore);
};

CMUtility.randomFloatBetween = function (minValue, maxValue) {
  var range = maxValue - minValue;
  var thisNumber = minValue + Math.random() * range;
  return thisNumber;
};

CMUtility.randomIntBetween = function (minValue, maxValue) {
  var range = maxValue - minValue;
  var thisNumber = Math.random() * range + minValue;
  return parseInt(thisNumber);
};

CMUtility.getFrameArray = function (frameName, from, to) {
  var frameArray = [];
  var index = 0;
  for (var frameNumber = from; frameNumber <= to; frameNumber++) {
    var name = frameName + frameNumber + ".png";
    var spriteFrame = cc.spriteFrameCache.getSpriteFrame(name);
    frameArray.push(spriteFrame);
  }
  return frameArray;
};

CMUtility.angleBetween = function (v1, v2) {
  var len1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y);
  var len2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y);

  var dot = v1.x * v2.x + v1.y * v2.y;

  var a = dot / (len1 * len2);

  if (a >= 1.0) return 0.0;
  else if (a <= -1.0) return 3.14;
  else {
    a = Math.acos(a);
    return a;
  }
  // 0..PI
};

CMUtility.getSpiderCount = function () {
  var spiderCountValue = parseInt(localStorage.getItem("spiderCount")) || 0;
  return spiderCountValue;
};
CMUtility.setSpiderCount = function (spiderCount) {
  localStorage.setItem("spiderCount", spiderCount);
};

CMUtility.getButtonAnimations = function () {
  return new cc.Sequence(
    new cc.DelayTime(0.3),
    new cc.ScaleTo(0.2, 1.15),
    new cc.ScaleTo(0.1, 0.8),
    new cc.ScaleTo(0.1, 1.0)
  );
};

CMUtility.postToFacebook = function (message) {
  FB.ui(
    {
      method: "feed",
      name: "Pots vs Spiders",
      link: "https://apps.facebook.com/potsvsspiders",
      picture:
        "http://games.frimustechnologies.com/potsvsspiders/res/Icon-500.png",
      caption: "Pots vs Spiders is pretty amazing. Try it for FREE!",
      description: message,
    },
    function (response) {
      if (response && response.post_id) {
      } else {
      }
    }
  );
};
