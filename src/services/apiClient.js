export const apiClient = {
  _token: null,


  setToken(token) {
    this._token = token;
  },

  clearToken() {
    this._token = null;
  },

  async _request(method, url, data = null) {
    url = import.meta.env.VITE_API_BASE_URL + url;


    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    // attach token if available
    if (this._token) {
      options.headers['Authorization'] = `Bearer ${this._token}`;
    }

    // attach body if needed
    if (data) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, options);

      const contentType = response.headers.get('content-type');
      const responseData = contentType?.includes('application/json')
        ? await response.json()
        : await response.text();

      if (!response.ok) {
        return {
          ok: false,
          status: response.status,
          data: responseData,
        };
      }

      return {
        ok: true,
        status: response.status,
        data: responseData,
      };
    } catch (error) {
      return {
        ok: false,
        error: error.message,
      };
    }
  },

  get(url) {
    return this._request('GET', url);
  },

  post(url, data) {
    return this._request('POST', url, data);
  },

  put(url, data) {
    return this._request('PUT', url, data);
  },

  delete(url) {
    return this._request('DELETE', url);
  },
};