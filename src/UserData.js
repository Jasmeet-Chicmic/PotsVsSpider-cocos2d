/**
 * Created by vinod on 09/05/16.
 */
var UserData = cc.Sprite.extend({
    readyForDeletion : false,
    userDataName : null,
    spriteProperty:null,
    type : null,
    tag : null,
    userDataSprite :null,

    init:function () {
        this._super();
    },

    ctor : function () {
        this._super();
    },

    //initWithUserData : function (udName) {
    //    this.userDataSprite = new cc.Sprite("#"+udName);
    //    return  this.userDataSprite;
    //},

    getTag : function(){
        return this.tag;
    },

    setTag: function(tag){
        this.tag = tag;
    }

});


 UserData.create = function (udName) {
     var  pSprite = new UserData();

     if (pSprite.initWithSpriteFrameName(udName))
     {
         pSprite.release();
         return pSprite;
     }

     pSprite.release();
     return null;


 }