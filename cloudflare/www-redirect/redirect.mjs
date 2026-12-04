export default {
  fetch(request) {
    const source = new URL(request.url);
    const target = new URL('https://elaxuwu.me');
    target.pathname = source.pathname;
    target.search = source.search;
    return Response.redirect(target, 301);
  },
};
