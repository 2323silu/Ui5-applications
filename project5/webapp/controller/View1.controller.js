sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel",
     "sap/m/MessageToast"


], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("project5.controller.View1", {
        onInit() {
        this.getDataUsingAjax();
        this.createProduct();
        this.updatrwholeProduct();
        this.deleteProduct();
    
      },
      Onsignin:function(oEvent){
        var sUser=this.byId("name").getValue();
        var sPassword=this.byId("password").getValue();
        if(sUser==="admin" && sPassword==="1234"){
          MessageToast.show("login sucess");
           const oRouter = this.getOwnerComponent().getRouter();
 		     oRouter.navTo("main");
        }
        else{
          MessageToast.show("error");
        }
      },
      //  onPressButton: function () {
      //       var oModel = this.getOwnerComponent().getModel();
      //       var that = this;
      //       oModel.read("/Products",{
      //           success: function (oData) {
      //               that.getView().getModel("ProductModel").setData(oData);
      //               console.log(oData);
      //           }.bind(this), error: function (err) {
      //               console.log(err);
      //           }
      //       })
      //   }
      getDataUsingAjax: function () {
            jQuery.ajax({
                type: "GET",
                contentType: "application/json",
                url: "/V2/(S(4pmdj05jg15ajvujwmrbr2id))/OData/OData.svc/Products?$format=json",
                async: false,
                success: function (oData) {
                    console.log("Products: " , oData);
                }, error: function (err) {
                    console.error(err);
                }
            })
        },
    createProduct: function () {
    jQuery.ajax({
        type: "POST",
        url: '/V2/(S(4pmdj05jg15ajvujwmrbr2id))/OData/OData.svc/Products',
        contentType: "application/json",
        data:JSON.stringify({ 
            ID: 100,
            Name: "bb product",
            Description: "Whole grain bread",
            Price: "2.5",
            Rating: 4,
            ReleaseDate: "2026-03-26T11:14:38.116Z",
            DiscontinuedDate: null
         }),

        success: function (oData) {
            console.log("Created:", oData);
        },
        error: function (err) {
            console.error(err.message);
        }
    });
    
},
 updatrwholeProduct: function () {
    jQuery.ajax({
        type: "PUT",
        url: '/V2/(S(4pmdj05jg15ajvujwmrbr2id))/OData/OData.svc/Products(4)',
        contentType: "application/json",
        data:JSON.stringify({ 
            ID: 4,
            Name: "bm product",
            Description: "Whole grain bread",
            Price: "102.5",
            Rating: 5,
            ReleaseDate: "2026-03-26T11:14:38.116Z",
            DiscontinuedDate: null
         }),

        success: function (oData) {
            console.log("Updated:", oData);
        },
        error: function (err) {
            console.error(err.message);
        }
    });
    
},
deleteProduct: function () {
    jQuery.ajax({
        type: "DELETE",
        url: '/V2/(S(4pmdj05jg15ajvujwmrbr2id))/OData/OData.svc/Products(4)',
        contentType: "application/json",
        data:JSON.stringify({ 
            ID: 4,
            Name: "bm product",
            Description: "Whole grain bread",
            Price: "102.5",
            Rating: 5,
            ReleaseDate: "2026-03-26T11:14:38.116Z",
            DiscontinuedDate: null
         }),

        success: function (oData) {
            console.log("DELETE:", oData);
        },
        error: function (err) {
            console.error(err.message);
        }
    });
    
}
    });
});