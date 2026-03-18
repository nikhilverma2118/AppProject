import { admin } from "../../Entities/admin"
import bcrypt from 'bcrypt'
import { generateToken } from "../../utility/jwt"
import status from "../../helper/status"

export const login = async (req: any, res: any) => {
    const { email, password } = req.body
    try {
        const data = await admin.findOne({ where: { email } })
        if (data) {
            const isMatched = await bcrypt.compare(password, data.password)
            if (isMatched) {
                const token = generateToken(data?.id, data?.email)
                return status(res, true, 200, "User Login Successfull ", { data, token }, false)
            }


            else {
                return status(res, false, 404, "Incorect Password?", [], true)
            }
        }
        else {
            return status(res, false, 404, "Admin is Not Found!", [], true)
        }
    }
    catch (error) {
        return status(res, false, 500, "Internal Server Error!", [], true)
    }
}