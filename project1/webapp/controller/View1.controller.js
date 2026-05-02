sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("nm.project1.controller.View1", {

        onInit() {
            var employeeDetails = {
                employees: [
                    {
                        name: "Sidharth",
                        age: 23,
                        address: [
                            {
                                at: "Sangam"
                            },
                            {
                                at: "bbsr"
                            }
                        ]
                    },
                    {
                        name: "Sai",
                        age: 23,
                        address: [
                            {
                                at: "xy"
                            },
                            {
                                at: "ctk"
                            }
                        ]
                    },
                    {
                        name: "Ashish",
                        age: 23,
                        address: [
                            {
                                at: "xz"
                            },
                            {
                                at: "DU"
                            }
                        ]
                    }
                ]
            };

            // 1st way to store the data in a model
            var empModel = new sap.ui.model.json.JSONModel(employeeDetails);
            this.getView().setModel(empModel);
            this.getView().setModel(empModel, "appModel");
            console.log(this.getView().getModel().getData().employees[0].address[1].at);
        },

         onPress:function(oEvent){
        //    var name = this.byId("name").getValue();
        //     var title = this.byId("lname").getValue();

        //    this.byId("result").setText("|my name is :"+ name  + title)
        // alert
        //alert("hello");
        console.log("message is:"+oEvent);
        var model=this.getView().getModel("appModel");
        var res=model.getData();
        var bbsr=res.employees[0].address[1].at;
        alert("city name is"+bbsr);

          }
    });
});