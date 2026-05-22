import { ThisReceiver } from '@angular/compiler';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {
  test: any;
  constructor() {

  }

  get() {
    return this.test;
  }

  set(val: any) {
    this.test = val;
  }

}
