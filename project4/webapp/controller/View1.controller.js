sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/m/MessageToast",
   "sap/ui/model/json/JSONModel"
], (Controller,MessageToast,JSONModel) => {
    "use strict";

    return Controller.extend("project4.controller.View1", {
        onInit() {
          var oData={
            Employee:{
              EmployeeId:"",
              Firstname:"",
              lastname:"",
              Email:"",
              mobilenumber:"",
              gender:0,
              department:"",
              dateofjoin:"",
              isActive:""

            }
            
          }
          var oModel=new JSONModel(oData);
          this.getView().setModel(oModel,"appmodel");
        },
        onClick:function(){
          var oModel=this.getView().getModel("appmodel");
          var odata=oModel.getData();
          var res=odata.setData();
        }
    });
});