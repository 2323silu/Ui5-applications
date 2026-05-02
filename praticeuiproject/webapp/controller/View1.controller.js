sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], (Controller,Filter,FilterOperator) => {
    "use strict";

    return Controller.extend("praticeuiproject.controller.View1", {
        onInit() {
        },
        onsave: function (oEvent) {

    var oItem = oEvent.getParameter("listItem");
    var oContext = oItem.getBindingContext("Lapmodel");

    var sPath = oContext.getPath();

    const oRouter = this.getOwnerComponent().getRouter();

    oRouter.navTo("RouteView2", {
        sPath: window.encodeURIComponent(sPath)
    });
},
onSearchLive:function(oEvent) {
      const aFilter = [];
      const oList=this.getView().byId("invoiceList");
      let oBind=oList.getBinding("items");
		const oSearchdata=oEvent.getParameter("query");
      if(oSearchdata){
         aFilter.push(new Filter("name", FilterOperator.EQ,oSearchdata));
      }
      oBind.filter(aFilter);
		}
    });
});