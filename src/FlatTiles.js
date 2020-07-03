/**
 * Created by gsharma on 18/05/16.
 */

var FlatTiles = cc.Sprite.extend({
    type : null,
    indexH : null,
    indexV : null,
    posX : null,
    posY : null,


    ctor : function(){
        this._super();
    },

    initWithSpriteFrameName : function(){
        if(!this._super("ColorTile.png"))
            return false;
        return true;
    }

});



