const errorMiddleware = (err, req, res, next) => {
    // console.error("========== ERROR DETAILS ==========");
    // console.error(err);
    // console.error(err.stack);
    // console.error("===================================");

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
        errors: err.errors || [],
        stack: err.stack,
    });
};

export default errorMiddleware;