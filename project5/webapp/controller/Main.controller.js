sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("project5.controller.Main", {
      onInit() {
      },
      onItemSelect: function (oEvent) {
        var sKey = oEvent.getParameter("item").getKey();
        this.getOwnerComponent().getRouter().navTo(sKey);
      }
  });
});