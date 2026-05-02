sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("nm.project1.controller.App", {
      onInit() {
      },
     onPress: function () {
          alert("ok ckicked");
        }

  });
});