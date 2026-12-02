export default async (request, context) => {
  const url = new URL(request.url);
  if (url.hostname === "streetswindowsandsiding.netlify.app") {
    return Response.redirect("https://streetswindowsandsiding.com" + url.pathname + url.search, 301);
  }
  return context.next();
};
