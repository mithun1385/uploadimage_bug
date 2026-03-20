const cds = require('@sap/cds');

module.exports = class FileService extends cds.ApplicationService {

    async init() {

        const { Attachments } = this.entities;

        // 🔹 UNBOUND ACTION - Upload
        this.on('uploadFile', async (req) => {

            const { fileName, mediaType, content } = req.data;

            const result = await INSERT.into(Attachments).entries({
                fileName,
                mediaType,
                content,
                createdAt: new Date()
            });

            return result.ID;
        });


        // 🔹 BOUND ACTION - Download
        this.on('downloadFile', Attachments, async (req) => {

            const ID = req.params[0].ID;

            const file = await SELECT.one
                .from(Attachments)
                .where({ ID });

            if (!file) {
                req.error(404, "File not found");
            }

            return file.content;
        });

        return super.init();
    }
};