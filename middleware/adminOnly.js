export function adminOnly(req, res, next) {
    if (!req.authUser.isAdmin) {
        return res.status(403).json({
            message: 'Solo admin'
        })
    }

    next()
}