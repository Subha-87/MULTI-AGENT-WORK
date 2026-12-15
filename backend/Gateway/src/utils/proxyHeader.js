import proxy from "express-http-proxy";

export const proxyWithHeader = (serviceUrl) => {
  console.log("Proxy Service:", serviceUrl);
  const proxyMiddleware = proxy(serviceUrl, {
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
      if (srcReq.user) {
        proxyReqOpts.headers = {
          ...proxyReqOpts.headers,
          "x-user-id": String(srcReq.user.userId),
        };
      }

      return proxyReqOpts;
    },
  });

  return proxyMiddleware;
};
