export default class HttpClient {

  static async get(url) {
    const response = await window.api.request(url, {method: 'GET'});
    console.log(response.data);

    return response;
  }
}