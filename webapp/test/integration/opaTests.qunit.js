/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["logali/employees/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
