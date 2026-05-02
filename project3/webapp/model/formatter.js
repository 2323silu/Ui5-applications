sap.ui.define([], () => {
	"use strict";

	return {
		checkage:function(sValue){
            var sage=Number(sValue);
            if(sage>=18){
                return ("Success");
            }else{
                return ("Error");
            }
        },
        checkvalid:function(value){
                var age=Number(value);
                if(age>=18){
                    return("eligible for vote");
                }
                else{
                    return("Not eligible for vote");
                }
        }
	};
});