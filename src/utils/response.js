export const asyncHandler = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch((err) => {
      return next(err);
    });
  };
};

export const globalErrHandling = (err, req, res, next) => {
  console.log(err);

  return res.status(err.cause || 500).json({
    err_msg: err.message,
    err,
    stack: process.env.MOOD == "dev" ? err.stack : undefined,
  });
};

export const successResponse = ({
  res,
  status = 200,
  message = "done",
  data,
} = {}) => {
  return res.status(status).json({ message, data });
};
