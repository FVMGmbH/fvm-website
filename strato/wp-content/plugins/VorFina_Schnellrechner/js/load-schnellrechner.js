'use strict';
(function($, document, window){
    console.log("schnellrechner js loaded");
    $(".sr-start-button").click(function(){
        let primaryColor = encodeURIComponent($(this).attr('primaryColor'));
        let primaryColorHover = encodeURIComponent(lightenDarkenColor($(this).attr('primaryColor'), 20));
        let secondaryColor = encodeURIComponent($(this).attr('secondaryColor'));
        
        let urlHashArray = $(this).attr('shortcodeUrl').split("#");
        let urlBase = urlHashArray[0];
        let urlHash = '#' + urlHashArray[1];
        let apiKey = $(this).attr('apiKey')

        let url = urlBase + "?primaryColor=" + primaryColor + "&secondaryColor=" + secondaryColor + "&primaryColorHover=" + primaryColorHover + urlHash;
        console.log(url);
        let id = $(this).attr('shortcodeId');

        $(".iframe-area[shortcodeId=" + id + "]").append(`
        <iframe 
        height='800px' 
		width='100%' 
        src='${url}'
        >
        </iframe>`
        )
        $(".sr-placeholder-area[shortcodeId=" + id + "]").hide();
    })
    console.log($(".sr-start-button").attr("triggeronload"))
    
    $(".sr-start-button").each(function(){
        console.log(this)
        if($(this).attr("triggeronload") == "onload"){
            $(this).click();
        }
    })
    /*
    if($(".sr-start-button").attr("triggeronload") == "onload"){
        console.log($(".sr-start-button").attr("triggeronload"))
        $(this).click();
    }*/

    function lightenDarkenColor(col,amt) {
        var usePound = false;
        if ( col[0] == "#" ) {
            col = col.slice(1);
            usePound = true;
        }
    
        var num = parseInt(col,16);
    
        var r = (num >> 16) + amt;
    
        if ( r > 255 ) r = 255;
        else if  (r < 0) r = 0;
    
        var b = ((num >> 8) & 0x00FF) + amt;
    
        if ( b > 255 ) b = 255;
        else if  (b < 0) b = 0;
    
        var g = (num & 0x0000FF) + amt;
    
        if ( g > 255 ) g = 255;
        else if  ( g < 0 ) g = 0;
    
        return (usePound?"#":"") + (g | (b << 8) | (r << 16)).toString(16);
    }
    
 
})(jQuery, document, window);

