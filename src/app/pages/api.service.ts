import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService implements OnInit {
  url: string = environment.server;//production.server;
  // url: string = "http://161.35.255.220";//local.server;
  // url: string = environment.server;//local.server;

  addCollpaseOnPageMove() {
    let c = document.getElementsByClassName("dx-device-mobile")[0];
    c?.classList.add("sidebar-collapse")
  }

  constructor(private http: HttpClient) {

  }

  ngOnInit(): void {
  }

  login(obj: any) {
    return this.http.post(`${this.url}/api/Login`, obj).toPromise();
  }
  getCountries() {
    return this.http.get(`${this.url}/api/GetCountries`).toPromise();
  }
  getZipcodes_w_c_s_c() {
    return this.http.get(`${this.url}/api/GetZipcodes_w_c_s_c`).toPromise();
  }

  getStore(id: any) {
    return this.http.get(`${this.url}/api/Stores/FindOne?store_id=${id}`).toPromise();
  }

  getStores(id: any) {
    return this.http.get(`${this.url}/api/Stores/Get?admin_id=${id}`).toPromise();
  }

  addStore(obj: any) {
    return this.http.post(`${this.url}/api/Stores/Add`, obj).toPromise();
  }
  
  async uploadAdvertismentImage(file: File, storeId: any, type: any) {
    const formData: FormData = new FormData();
    formData.append('file', file);
    formData.append('storeId', storeId);
    formData.append('type', type);
    return firstValueFrom(this.http.post(`${this.url}/api/Stores/uploadAdvertismentImage`, formData));
  }

  updateStore(obj: any) {
    return this.http.post(`${this.url}/api/Stores/Update`, obj).toPromise();
  }

  deleteStore(id: any) {
    return this.http.get(`${this.url}/api/Store/Remove?store_id=${id}`).toPromise();
  }

  //css settings

  getAllCSS(from: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/CssMaster/Get?FromStorePage=${from}`));
  }

  getCss(id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/CssMaster/FindOne?id=${id}`));
  }

  addCSS(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/CssMaster/Add`, obj));
  }

  updateCSS(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/CssMaster/Edit`, obj));
  }

  deleteCSS(id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/CssMaster/Remove?id=${id}`));

  }


  //Lottery

  getAllLotteries() {
    return firstValueFrom(this.http.get(`${this.url}/api/Lottery/Get`));
  }

  getLottery(id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/Lottery/FindOne?id=${id}`));
  }

  addLottery(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/Lottery/Add`, obj));
  }

  updateLottery(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/Lottery/Edit`, obj));
  }

  deleteLottery(id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/Lottery/Remove?id=${id}`));

  }

  async uploadLotteryImage(file: File, lotteryId: any) {
    const formData: FormData = new FormData();
    formData.append('file', file);
    formData.append('lotteryId', lotteryId);
    return firstValueFrom(this.http.post(`${this.url}/api/Lottery/uploadLotteryImage`, formData));
  }

  addUpdateStoreLottery(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/Lottery/addUpdateStoreLottery`, obj));
  }

  getStoreLotteriesMapping(store_id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/Lottery/GetStoreLotteriesMapping?store_id=${store_id}`));
  }
  // async getLotteryImage(filename: any) {
  //   return firstValueFrom(this.http.get(`${this.url}/api/Lottery/getLotteryImage?filename=${filename}`));
  // }

  // }
  // export class UploadFilesService {

  //   // url: string = "http://159.223.170.199:80";//production.server;
  //   url: string = "http://161.35.255.220";//local.server;
  //   constructor(private http: HttpClient) { }
  //   uploadLotteryImage(file: File): Observable<HttpEvent<any>> {
  //     const formData: FormData = new FormData();
  //     formData.append('file', file);
  //     const req = new HttpRequest('POST', `${this.url}/api/Lottery/uploadLotteryImage`, formData, {
  //       reportProgress: true,
  //       responseType: 'json'
  //     });
  //     return this.http.request(req);
  //   }
  //   getLotteryImages(): Observable<any> {
  //     return this.http.get(`${this.url}/api/Lottery/getLotteryImages`);
  //   }
  // }

  //#region Users
  getUsers() {
    return firstValueFrom(this.http.get(`${this.url}/api/User/Get`));
  }

  getAllUsers(id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/User/Get?id=${id}`));
  }

  findOne(id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/User/FindOne?id=${id}`));
  }

  addUser(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/User/Add`, obj));
  }

  updateUser(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/User/Edit`, obj));
  }

  deleteUser(id: any) {
    return firstValueFrom(this.http.get(`${this.url}/api/User/Remove?id=${id}`));

  }

  addAccessibilityLayer() {
    return this.http.get(`${this.url}/api/User/addAccessibilityLayer`).toPromise();
  }
  removeAccessibilityLayer() {
    return this.http.get(`${this.url}/api/User/removeAccessibilityLayer`).toPromise();
  }

  GetLotteryDisplaySettings(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/GetLotteryDisplaySettings`, obj));
  }

  SaveLotteryDisplaySettings(obj: any) {
    return firstValueFrom(this.http.post(`${this.url}/api/SaveLotteryDisplaySettings`, obj));
  }
  //#endregion

}
