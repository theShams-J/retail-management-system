class AppConfig {
  static appName = "SHAMS";
  static logo = "a.png";
  static storageUrl = `${this.baseUrl}/storage`;
  static baseUrl = 'http://localhost/react/new/RMS/webapi/public';  // local
  static fileUrl = 'http://localhost/react/new/RMS/webapi/public'; // local

  // static fileUrl = 'http://shams67.intelsofts.com/projects/react/webapi/public';   // remote
  // static baseUrl = 'http://shams67.intelsofts.com/projects/react/webapi/public';  // remote

  static apiUrl = `${this.baseUrl}/api`;
}
export default AppConfig;