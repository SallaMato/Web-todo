import jwt from 'jsonwebtoken'

const {verify} = jwt

export const auth = (req,res,next) => {
    const token = req.headers['authorization']
    if(!token) {
        return res.status(401).json({message: 'No token provided'})
    }

    verify(token,process.env.jWT_SECRET, (err,decoded) => {
        if(err) {
            return res.status(401).json({message: 'Failed to authenticate token'})
        }
        next()
    })
}

