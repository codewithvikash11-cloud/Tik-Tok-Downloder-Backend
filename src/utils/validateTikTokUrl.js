const validateTikTokUrl = (value) => {
  if (!value || typeof value !== 'string') {
    return false;
  }

  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase();

    return [
      'www.tiktok.com',
      'tiktok.com',
      'm.tiktok.com',
      'vm.tiktok.com',
      't.tiktok.com',
    ].includes(host);
  } catch (error) {
    return false;
  }
};

module.exports = validateTikTokUrl;
