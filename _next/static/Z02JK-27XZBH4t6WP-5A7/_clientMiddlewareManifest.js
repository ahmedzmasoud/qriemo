self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/qriemo(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!api\\/|api$|auth\\/|_next|_vercel|.*\\..*).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/((?!api/|api$|auth/|_next|_vercel|.*\\..*).*)"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()