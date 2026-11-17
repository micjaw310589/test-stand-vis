export default class HttpClient {

  static async get(url) {
    const response = await window.api.request(url, {method: 'GET'});
    // console.log(response.data);

    if (!response.ok) {
      return { status: response.status, statusText: response.statusText };
    }
    
    return { status: response.status, statusText: response.statusText, data: response.data };
  }
}