sap.ui.define([
  "sap/ui/core/mvc/Controller",
], (Controller) => {
  "use strict";

  return Controller.extend("project3.controller.Detail", {
      onInit() {
         const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("RouteView2").attachPatternMatched(this.onObjectMatched, this);
		},
     onObjectMatched : function(oEvent){
       var sArguments = oEvent.getParameter("arguments");
    //   var sEmpid=sArguments.EmpId;
       var sPath= window.decodeURIComponent(sArguments.sPath);
       this.getView().bindElement({
				path: sPath,
				model: "empmodel1"
		 	});

    },
     clickon:function(){
    //    var oEmpModel = this.getView().getModel("empmodel");
    //    var oNewStudents = oEmpModel.getProperty("/newStudent");
    //    var oStudents = oEmpModel.getProperty("/students");
    //    oStudents.push(oNewStudents);
    //    oEmpModel.setProperty("/students", oStudents);
    //     var sData = {
    //       StudentID: "",
    //       StudentNAME: "",
    //       StudentAge: "",
    //       StudentCourse: "",
    //       StudentCity: ""
    //     };
    //     oEmpModel.setProperty("/newStudent", sData)
        const oRouter = this.getOwnerComponent().getRouter();
 		    oRouter.navTo("RouteView1");

     }

	});
});