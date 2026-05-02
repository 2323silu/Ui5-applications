sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], (Controller, JSONModel,MessageToast) => {
  "use strict";

  return Controller.extend("project6.controller.View1", {
    onInit() {
      const Empdata={
      Employee:[
         {
            EmpId:"E001",
            Name:"ak",
            Department:"IT",
            Salary:20000,
            Location:"BBSR"
         },
         {
            EmpId:"E002",
            Name:"sibasish",
            Department:"Management",
            Salary:200000,
            Location:"ctc"
         },
         {
            EmpId:"E003",
            Name:"abhishek",
            Department:"hr",
            Salary:30000,
            Location:"BBSR"
         },
         {
            EmpId:"E004",
            Name:"akd",
            Department:"IT",
            Salary:50000,
            Location:"BBSR"
         },
         {
            EmpId:"E005",
            Name:"dasak",
            Department:"Development",
            Salary:20000,
            Location:"puri"
         },
      ]

      // const stddata={
      //    student : [
      //     {
      //       StudentID:"",
      //       StudentNAME:"",
      //       StudentAge:"",
      //       StudentCourse:"",
      //       StudentCity:""

      //     }
      //    ]
      // }

    //   var stuData = {
    //     newStudent: {
    //       StudentID: "",
    //       StudentNAME: "",
    //       StudentAge: "",
    //       StudentCourse: "",
    //       StudentCity: ""
    //     },
    //     students: []
    //   }


    //   const oModel = new JSONModel(stuData);
    //   this.getView().setModel(oModel, "empmodel");

    //   // const simpledata= new JSONModel();
    //   // this.getView().setModel(simpledata,"simpmodel");




    // },

//     clickon: function () {
//       var oEmpModel = this.getView().getModel("empmodel");
//       var oNewStudents = oEmpModel.getProperty("/newStudent");
//       var oStudents = oEmpModel.getProperty("/students");
//       oStudents.push(oNewStudents);
//       oEmpModel.setProperty("/students", oStudents);
//       // var sData = {
//       //   StudentID: "",
//       //   StudentNAME: "",
//       //   StudentAge: "",
//       //   StudentCourse: "",
//       //   StudentCity: ""
//       // };
//       // oEmpModel.setProperty("/newStudent", sData)
//       // oEmpModel.refresh();
//     },
//     clickoff:function(){
//       var cmodel=this.getView().getModel("empmodel");
//        var sData = {
//         StudentID: "",
//         StudentNAME: "",
//         StudentAge: "",
//         StudentCourse: "",
//         StudentCity: ""
//       };
//       cmodel.setProperty("/newStudent", sData)
//       cmodel.refresh();
//     },
//     async onOpenDialog() {
//       this.oDialog ??= await this.loadFragment({
//         name: "project6.fragments.simple"
//       });

//       this.oDialog.open();
//     },
//     onCloseDialog() {
//       this.byId("helloDialog").close();
//     },
//     onsave:function(){
//       MessageToast.show("Employee Saved Successfully");
//       this.oDialog.close();
   }
},
handleUploadComplete: function(oEvent) {
			// Please note that the event response should be taken from the event parameters but for our test example, it is hardcoded.

			var sResponse = "File upload complete. Status: 200",
				iHttpStatusCode = parseInt(/\d{3}/.exec(sResponse)[0]),
				sMessage;

			if (sResponse) {
				sMessage = iHttpStatusCode === 200 ? sResponse + " (Upload Success)" : sResponse + " (Upload Error)";
				MessageToast.show(sMessage);
			}
		},

		handleUploadPress: function() {
			var oFileUploader = this.byId("fileUploader");
			oFileUploader.checkFileReadable().then(function() {
				oFileUploader.upload();
			}, function(error) {
				MessageToast.show("The file cannot be read. It may have changed.");
			}).then(function() {
				oFileUploader.clear();
			});
		}

  });
 });