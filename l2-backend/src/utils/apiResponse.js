export function sendSuccess(res, data) {
  res.json({
    data,
    status: 200,
    message: "Success",
  });
}
