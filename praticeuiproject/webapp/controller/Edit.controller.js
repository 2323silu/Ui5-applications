sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("praticeuiproject.controller.Edit", {
      onInit() {
         const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("RouteView3").attachPatternMatched(this.onObjectMatched, this);

      },
      onObjectMatched : function(oEvent){
        var sArguments = oEvent.getParameter("arguments");
        var pPath= window.decodeURIComponent(sArguments.pPath);
       this.getView().bindElement({
        path: pPath,
        model: "Lapmodel"
    });
},
onSave:function(){
  var oEmpModel = this.getView().getModel("Lapmodel1");
       var oNewStudents = oEmpModel.getProperty("/newData");
       var oStudents = oEmpModel.getProperty("/Data");
       oStudents.push(oNewStudents);
       oEmpModel.setProperty("/Data", oStudents);
       const oRouter = this.getOwnerComponent().getRouter();
 		    oRouter.navTo("RouteView1");
}
  });
});