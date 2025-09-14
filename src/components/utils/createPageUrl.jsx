export const createPageUrl = (pageName, params = '') => {
  const baseUrl = `/${pageName.toLowerCase()}`;
  return params ? `${baseUrl}?${params}` : baseUrl;
};