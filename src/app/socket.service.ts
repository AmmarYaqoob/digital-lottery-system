import { Injectable } from '@angular/core';
// import { io } from "socket.io-client";
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  socket: any;
  storeLotteriesMappingData: any;

  constructor() {
    //this.initializeSocket()
  }

  // initializeSocket() {
  //   this.socket = io(environment.server);
  // }

  // getStoreLotteriesMapping(store_id: any) {
  //   this.socket.emit("GetStoreLotteriesMapping", store_id);
  // }

  // _setdata(data: any) {
  //   this.storeLotteriesMappingData = data;
  // }

  // _getdata() {
  //   return this.storeLotteriesMappingData;
  // }

  // addUpdateStoreLottery(obj: any) {
  //   this.socket.emit("AddUpdateStoreLottery", obj);
  // }
}
