sap.ui.define([
    "sap/ui/core/mvc/Controller","sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("com.learning.profilecard.profilecard.controller.View1", {
        onInit:function() {
            const oProfileData = {
                name:"John Doe",
                role:"Frontend Developer",
                status:"Active"
            };
            const oModel = new JSONModel(oProfileData);
            this.getView().setModel(oModel);
        }
    });
});