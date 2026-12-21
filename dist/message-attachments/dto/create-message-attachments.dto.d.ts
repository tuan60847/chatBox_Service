import { AttachmentType } from '@prisma/client';
export declare class CreateMessageAttachmentDto {
    messageId: string;
    type: AttachmentType;
    fileName: string;
    fileUrl: string;
    publicId?: string | null;
    mimeType?: string | null;
    format?: string | null;
    fileSize?: string | null;
    thumbnailUrl?: string | null;
    width?: number | null;
    height?: number | null;
    durationSeconds?: number | null;
}
