using { my.files as db } from '../db/schema';

service FileService {
    entity Attachments as projection on db.Attachments;
}