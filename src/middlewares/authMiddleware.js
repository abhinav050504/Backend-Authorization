
import { ApiError } from "../utils/ApiError.js";
import { verifyAccessToken } from "../utils/tokens.utils.js";

const authMiddleware = async(req,res,next) => {
    try {
        const authHeader = req.headers.authorization;
    
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new ApiError( 401, " Unauthorized: Token Missing error in authHeader");
        }

        // Match the header with Bearer <token> pattern safely
        const match = /^Bearer\s+(.+)$/i.exec(authHeader);
        if(!match){
            return next(new ApiError(401, "Unauthorized, error in matching the token"))
        }

        const token = match[1];
        
        const decoded = await verifyAccessToken(match[1]);
        req.user = {
            id: decoded.sub,
            scope: decoded.role || decoded.scope,
            jti: decoded.jti,
            status: decoded.status
        };

        return next();
    } catch (err) {
        console.error("Auth middleware error: ",err)
        return next(new ApiError(401, "Unauthorized, error in catch block"))
    }
}

export{ authMiddleware };