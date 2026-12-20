import { IUser } from '../models/User.model';
export declare const generateAccessToken: (userId: string, role: string) => string;
export declare const generateRefreshToken: (userId: string) => string;
export declare const hashPassword: (password: string) => Promise<string>;
export declare const comparePasswords: (plain: string, hashed: string) => Promise<boolean>;
export declare const generateSecureToken: () => string;
export declare const hashToken: (token: string) => string;
interface RegisterInput {
    email: string;
    username: string;
    password: string;
    fullName: string;
}
export declare const registerUser: ({ email, username, password, fullName }: RegisterInput) => Promise<{
    user: import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    };
    emailToken: string;
}>;
interface LoginInput {
    email: string;
    password: string;
}
export declare const loginUser: ({ email, password }: LoginInput) => Promise<{
    user: import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    };
    accessToken: string;
    refreshToken: string;
}>;
export declare const refreshTokens: (refreshToken: string) => Promise<{
    accessToken: string;
    refreshToken: string;
}>;
export declare const logoutUser: (userId: string) => Promise<void>;
export declare const verifyEmail: (token: string) => Promise<import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}>;
export declare const createPasswordResetToken: (email: string) => Promise<{
    user: import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    };
    token: string;
}>;
export declare const resetPassword: (token: string, newPassword: string) => Promise<import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}>;
export {};
//# sourceMappingURL=auth.service.d.ts.map