"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("../lib/db");
const { createHmac, randomBytes } = require('node:crypto');
class UserService {
    static generateHash(salt, password) {
        const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');
        return hashedPassword;
    }
    static createUser(payload) {
        const { firstName, lastName, email, password } = payload;
        const salt = randomBytes(32).toString();
        const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');
        return db_1.prismaClient.user.create({
            data: {
                firstName,
                lastName,
                email,
                password: hashedPassword,
                salt
            }
        });
    }
    static getUserByEmail(email) {
        return db_1.prismaClient.user.findUnique({ where: { email } });
    }
    static async getUserToken(payload) {
        const { email, password } = payload;
        const user = await UserService.getUserByEmail(email);
        if (!user)
            throw new Error('user not found');
        const userSalt = user.salt;
        const userHashPassword = UserService.generateHash(userSalt, password);
        if (userHashPassword === user.password)
            return token;
    }
}
exports.default = UserService;
