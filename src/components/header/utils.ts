export const getLinkData = (pathname: string) => {
  switch (pathname) {
    case '/order-overview':
      return {
        text: 'dashboard',
        link: '/',
      };
    case '/':
      return {
        text: 'overview',
        link: '/order-overview',
      };
    default:
      return {
        text: 'dashboard',
        link: '/',
      };
  }
};
