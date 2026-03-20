sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("fileupload.controller.App", {

        onInit: function () {
        },

        // 🔹 When file added
        onAfterItemAdded: async function (oEvent) {

            const oItem = oEvent.getParameter("item");
            const oModel = this.getView().getModel();

            // Step 1: Create empty entity
            const oContext = oModel.bindList("/Attachments").create({
                fileName: oItem.getFileName(),
                mediaType: oItem.getMediaType()
            });

            await oContext.created();

            const sID = oContext.getProperty("ID");

            // Step 2: Upload binary
            const sUploadUrl =
                `/odata/v4/file-service/Attachments(${sID})/content`;

            oItem.setUploadUrl(sUploadUrl);
            oItem.setHttpRequestMethod("PUT");

            this.byId("uploadSet").uploadItem(oItem);

            MessageToast.show("Upload successful");
        }

    });
});