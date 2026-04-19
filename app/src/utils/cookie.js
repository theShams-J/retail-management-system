class Cookie {
  static set(name, value, options = {}) {
    const {
      minutes = null,
      days = null,
      path = '/',
      domain = null,
      secure = false,
      sameSite = 'Lax'
    } = options;

    let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

    if (minutes !== null) {
      const expires = new Date(Date.now() + minutes * 60 * 1000);
      cookie += `; expires=${expires.toUTCString()}`;
    } else if (days !== null) {
      const expires = new Date(Date.now() + days * 864e5);
      cookie += `; expires=${expires.toUTCString()}`;
    }

    cookie += `; path=${path}`;
    if (domain) cookie += `; domain=${domain}`;
    if (secure) cookie += `; Secure`;
    if (sameSite) cookie += `; SameSite=${sameSite}`;

    document.cookie = cookie;
  }

  static get(name) {
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    for (const c of cookies) {
      const [key, val] = c.split('=');
      if (decodeURIComponent(key) === name) {
        return decodeURIComponent(val);
      }
    }
    return null;
  }

  static exists(name) {
    return this.get(name) !== null;
  }

  static delete(name, path = '/', domain = null) {
    this.set(name, '', { days: -1, path, domain });
  }
}

export default Cookie;