import jwt from 'jsonwebtoken'
import 'dotenv/config';

export const generateToken = (id: any, email: any) => {
    return jwt.sign({ id: id, email: email }, process.env.TOKEN_KEY as string, { expiresIn: '24h' })
}