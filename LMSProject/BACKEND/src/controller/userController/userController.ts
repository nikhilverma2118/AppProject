import { user } from "../../Entities/user"
import status from "../../helper/status"
import bcrypt from 'bcrypt'
import { generateToken } from "../../utility/jwt"

export const register = async (req: any, res: any) => {
    try {
        const { name, email, password, mobile } = req.body
        const isExist = await user.findOne({ where: { email: email } })
        if (isExist) {
            return status(res, false, 409, "User is Already Exist!", [], true)
        }
        else {
            const hashPassword = await bcrypt.hash(password, 10)
            const result = await user.save({ name, email, password: hashPassword, mobile })
            return status(res, true, 200, "User Register successfully", result, false)
        }
    }
    catch (error) {
        return status(res, false, 500, "Internal Server Error!", [], true)
    }
}

export const login = async (req: any, res: any) => {
    const { email, password } = req.body
    try {
        const data = await user.findOne({ where: { email } })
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
            return status(res, false, 404, "User is Not Found!", [], true)
        }
    }
    catch (error) {
        return status(res, false, 500, "Internal Server Error!", [], true)
    }
}