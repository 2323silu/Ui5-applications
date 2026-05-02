sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("project5.controller.Dashboard", {

        onInit: function () {

            
            var oData = {
                name: "Rahul",
                designation: "Software Engineer",
                email: "rahul@123.com",
                phone: "+91 9876543210",
                location: "Bhubaneswar",
                image: "controller/images/rahul-congress.jpg"
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);

        
            

           
        },

        

    });
});