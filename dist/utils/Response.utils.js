export const sendResponse = (res, statusCode, message, data) => {
    res.status(statusCode).json({
        message,
        data,
    });
};
//# sourceMappingURL=Response.utils.js.map