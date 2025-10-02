//@ts-nocheck

sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
  "use strict";

  return Controller.extend("logali.employees.controller.MainView", {
    onInit: function () {},

    onInputEmployeeLiveChange: function () {
      var inputEmployee = this.byId("idEmployeeInput");
      var valueEmployee = inputEmployee.getValue();

      if (valueEmployee.length === 6) {
        //inputEmployee.setDescription("OK");
        this.byId("idCountryLabel").setVisible(true);
        this.byId("idSelect").setVisible(true);
      } else {
        //inputEmployee.setDescription("Not OK");
        this.byId("idCountryLabel").setVisible(false);
        this.byId("idSelect").setVisible(false);
      }
    },
  });
});
