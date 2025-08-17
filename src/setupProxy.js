const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target:
        "https://script.google.com/macros/s/AKfycby9_stAksp9b2qxa3Loelk4tdzlW8ABw0YULT_ZTvN76HPevq3c3KjOoTOjYg8Mp_Bk/exec",
      changeOrigin: true,
      pathRewrite: {
        "^/api": "",
      },
    })
  );
};
