export function sendSuccess(res, data, status = 200) {
  res.status(status).json({
    data,
    status,
    message: "Success",
  });
}

export function sendPage(res, { data, total, page, size }) {
  res.json({
    data,
    total,
    page,
    size,
    status: 200,
    message: "Success",
  });
}
