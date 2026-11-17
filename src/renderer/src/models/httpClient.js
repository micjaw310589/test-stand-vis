export default class HttpClient {

  static async get(url) {
    const response = await fetch(url);
    if (!response.ok){
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    console.log(response.text);
    return response.text;
  }
}