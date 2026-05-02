sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("praticeuiproject.controller.Detail", {
      onInit() {
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("RouteView2").attachPatternMatched(this.onObjectMatched, this);

      },
      onObjectMatched : function(oEvent){
        var sArguments = oEvent.getParameter("arguments");
        var sPath= window.decodeURIComponent(sArguments.sPath);
       this.getView().bindElement({
        path: sPath,
        model: "Lapmodel"
    });
      },
      onedit:function(oEvent){
    var oButton = oEvent.getSource();
    var oContext = oButton.getBindingContext("Lapmodel");

    var pPath = oContext.getPath();

    const oRouter = this.getOwnerComponent().getRouter();

    oRouter.navTo("RouteView3", {
        pPath:window.encodeURIComponent(pPath)
    });      
  },
  ondelete:function(oEvent){
    var oModel = this.getView().getModel("Lapmodel");
    var sPath = this.getView().getBindingContext("Lapmodel").getPath();

    var iIndex = parseInt(sPath.split("/")[2]);
    var aData = oModel.getProperty("/Laptops");

    aData.splice(iIndex, 1);

    oModel.setProperty("/Laptops", aData);

    this.getOwnerComponent().getRouter().navTo("RouteView1");
  }
     });
});