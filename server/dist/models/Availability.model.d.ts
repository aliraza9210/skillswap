import mongoose, { Document } from 'mongoose';
export interface IAvailability extends Document {
    user: mongoose.Types.ObjectId;
    schedule: Array<{
        day: string;
        slots: Array<{
            start: string;
            end: string;
        }>;
        isAvailable: boolean;
    }>;
    timezone: string;
    updatedAt: Date;
}
export declare const Availability: mongoose.Model<IAvailability, {}, {}, {}, Document<unknown, {}, IAvailability, {}, mongoose.DefaultSchemaOptions> & IAvailability & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAvailability>;
//# sourceMappingURL=Availability.model.d.ts.map