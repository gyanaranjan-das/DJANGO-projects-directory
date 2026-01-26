sap.ui.define([
    "sap/ui/core/mvc/Controller",
], (Controller) => {
    "use strict";

    return Controller.extend("com.learning.helloreality.helloreality.controller.View1", {
        onInit() {
        },
        onChangeReality: function () {
            sap.m.MessageToast.show("Reality Changed");
        }
    });
});