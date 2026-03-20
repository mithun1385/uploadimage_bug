namespace my.files;

entity Attachments {
    key ID        : UUID;
    fileName      : String;
    mediaType     : String;
    @Core.MediaType: mediaType
    content       : LargeBinary;
}