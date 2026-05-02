/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["nm/project1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
