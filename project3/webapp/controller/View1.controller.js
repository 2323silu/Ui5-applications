sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../model/formatter",
    "sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
    "sap/ui/model/resource/ResourceModel",
    "sap/m/MessageToast"
], (Controller,JSONModel, formatter,Filter,FilterOperator,ResourceModel,MessageToast) => {
    "use strict";

    return Controller.extend("project3.controller.View1", {
        formatter:formatter,
        onInit() {
      //       const Empdata={
      // Employee:[
      //    {
      //       EmpId:"E001",
      //       Name:"ak",
      //       Department:"IT",
      //       Salary:20000,
      //       Location:"BBSR",
      //       age:24,
      //       remarks:"eligible"
      //    },
      //    {
      //       EmpId:"E002",
      //       Name:"sibasish",
      //       Department:"Management",
      //       Salary:200000,
      //       Location:"ctc",
      //       age:26,
      //       remarks:"eligible"
      //    },
      //    {
      //       EmpId:"E003",
      //       Name:"abhishek",
      //       Department:"hr",
      //       Salary:30000,
      //       Location:"BBSR",
      //       age:18,
      //       remarks:"eligible"
      //    },
      //    {
      //       EmpId:"E004",
      //       Name:"akd",
      //       Department:"IT",
      //       Salary:50000,
      //       Location:"BBSR",
      //       age:14,
      //       remarks:"eligible"
      //    },
      //    {
      //       EmpId:"E005",
      //       Name:"dasak",
      //       Department:"Development",
      //       Salary:20000,
      //       Location:"puri",
      //       age:20,
      //       remarks:"eligible"
      //    },
      // ]
      //   }
      //   var odata=new JSONModel(Empdata);
      //   this.getView().setModel(odata,"empmodel");

      //   var sData= new JSONModel();
      //   this.getView().setModel(sData,"simpmodel")

      // this section contains i18n properties.

      var oBundle=this.getOwnerComponent().getModel("i18n").getResourceBundle();
      var sText=oBundle.getText("greetingmessage",["ashish",5]);
      MessageToast.show(sText);

    },
    onempsearch(oEvent) {
      const aFilter = [];
      const oList=this.getView().byId("invoiceList");
      let oBind=oList.getBinding("items");
		const oSearchdata=oEvent.getParameter("query");
      if(oSearchdata){
         aFilter.push(new Filter("EmpId", FilterOperator.EQ,oSearchdata));
      }
      oBind.filter(aFilter);
		},
       onPress(oEvent) {
        //      var oItem = oEvent.getParameter("listItem");
        //      var oContext = oItem.getBindingContext("empmodel1");
        //      var oData = oContext.getObject();
        //      var sPath=oContext.getPath();
		// 	const oRouter = this.getOwnerComponent().getRouter();
		// 	oRouter.navTo("RouteView2",{
        //     Empid:window.encodeURIComponent(oData.EmpId),
        //     sPath:window.encodeURIComponent(sPath)
        //  });
        var oItem=oEvent.getParameter("rowIndex");
        var oContext=oEvent.getSource();
        var oData=oContext.getContextByIndex(oItem);
        var sPath=oData.getPath();

        const oRouter = this.getOwnerComponent().getRouter();
 		     oRouter.navTo("RouteView2",{
                sPath:window.encodeURIComponent(sPath)
             });
       
	 	}
    //          var oItem = oEvent.getParameter("listItem");
    //         var oContext = oItem.getBindingContext("empmodel");
    //          var oData = oContext.getObject();
    //         this.getView().getModel("simpmodel").setData(oData);

    //         this.oDialog ??= await this.loadFragment({
    //             name: "project3.fragments.HelloDialog"
    //         });
        
    //         this.oDialog.open();

      
    // },
        // async onOpenDialog() {
        //     // create dialog lazily
        //     this.oDialog ??= await this.loadFragment({
        //         name: "project3.fragments.HelloDialog"
        //     });
        
        //     this.oDialog.open();
        // },
        // onCloseDialog() {
		// 	this.byId("helloDialog").close();
		// },
        // onPaste: function(oEvent) {
		// 	const aData = oEvent.getParameter("data");
		// 	MessageToast.show("Pasted Data: " + aData);
		// },

        // onPress(){
        //     const oRouter = this.getOwnerComponent().getRouter();
 		//     oRouter.navTo("RouteView2");
        // }


    });
});