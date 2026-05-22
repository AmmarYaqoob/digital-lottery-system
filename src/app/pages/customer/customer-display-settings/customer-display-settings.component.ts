import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ApiService } from '../../api.service';
import { Socket } from 'ngx-socket-io';

@Component({
  selector: 'app-customer-display-settings',
  templateUrl: './customer-display-settings.component.html',
  styleUrls: ['./customer-display-settings.component.scss']
})
export class CustomerDisplaySettingsComponent implements OnInit {
  lotteries: any = [];
  boxLimit: any = Array(70).fill(0).map((x, i) => i);
  public isLoading = false;
  boxCount = 5;
  model: any = { lotteryNumber: '', is_new: '' }
  disabled = true;
  currentUser: any;
  isAdminScreen = true;
  lotteryPageUrl1 = '';
  lotteryPageUrl2 = '';

  constructor(private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router, private socket: Socket) {
    this.socket.emit('updateFromClient', { a: 123 });
  }

  ngOnInit(): void {
    let userObj = localStorage.getItem('currentUser');
    this.currentUser = userObj != null ? JSON.parse(userObj) : {};
    this.lotteryPageUrl1 = `/lotterydisplay/${this.currentUser.store_id}`;
    this.service.addCollpaseOnPageMove();
    this.isAdminScreen = this.router.url.includes("lottery") ? true : false;
    this.boxLimit = [];
    this.ngxService.start();
    this.isLoading = true;
    this.GetLotteries();
    this.socket.on("ClientGetLotteries", (res: any) => {
      this.ngxService.stop();
      if (res.IsSuccess) {
        this.lotteries = [...res.Data.data];
        let num = parseInt(res.Data.storeData.box_limit);
        this.boxLimit = Array(num).fill(0).map((x, i) => { return { num: i + 1, isModified: false } });
        if (res.Data.data2 && res.Data.data2.length) {
          res.Data.data2.map((y: any) => {
            let lot = this.lotteries.find((x: any) => x.id == y.lottery_id)
            y.is_big_lottery = lot ? lot.is_big_lottery : 0;
          });
          this.boxLimit.map((y: any) => {
            let i = res.Data.data2.findIndex((x: any) => x.box_num == y.num);
            if (i != -1) {
              y.isMapped = false;
              if (res.Data.data2[i]) {
                if (res.Data.data2[i].game_number) {
                  y.isMapped = true;
                }
                y.is_new = res.Data.data2[i].is_new;
                y.is_big_lottery = res.Data.data2[i].is_big_lottery == '0' ? false : true;
                y.gameNumber = res.Data.data2[i].game_number;
              }
            }
          });
          this.boxLimit.map((y: any) => {
            let i2 = this.lotteries.findIndex((x: any) => x.game_number == y.gameNumber);
            if (i2 != -1) {
              y.display_price = this.lotteries[i2].display_price;
              y.img_url = this.lotteries[i2].img_url;
            }
          });
          this.lotteryPageUrl1 = `/lotterydisplay/${this.currentUser.store_id}`;
        }
        if (res.Data.storeData.is_dual == 1) {
          this.lotteryPageUrl1 = `/lotterydisplay/${this.currentUser.store_id}-1`;
          this.lotteryPageUrl2 = `/lotterydisplay/${this.currentUser.store_id}-2`;
        }
        this.isLoading = false;
      } else {
        console.log(res.Message);
      }
    });
  }

  async GetLotteries() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      this.socket.emit('GetStoreLotteriesMapping', this.currentUser.store_id);
    } catch (e) {
      this.ngxService.stop();
    }
  }

  Edit(box: any, is_new: any) {
    this.disabled = false;
    box.isModified = true;
    // if (is_new) {
    //   box.is_new = true;
    // }
  }

  async Update() {
    try {
      this.disabled = true;
      let updateArray = this.boxLimit.filter((x: any) => x.isModified == true);
      this.ngxService.start();
      this.isLoading = true;
      updateArray[0].store_id = this.currentUser.store_id;
      this.socket.emit("AddUpdateStoreLottery", updateArray);
      this.isLoading = false;
      this.ngxService.stop();
      // if (res.IsSuccess) {
      //   this.GetLotteries()
      //   this.isLoading = false;
      // } else {
      //   console.log(res.Message);
      // }
    } catch (e) {
      this.ngxService.stop();
    }
  }

  CustomerDisplay(page: any) {
    if (page == 2) {
      window.open(this.lotteryPageUrl2, '_blank');
    } else {
      window.open(this.lotteryPageUrl1, '_blank');
    }
  }

  // async CopyURL() {
  //   await navigator.clipboard.writeText(`${window.location.origin}/lotterydisplay/dsihfiu3fkjsdq${this.currentUser.store_id}phi778sdufh8w6/jhsghdfkgyfiuuiyfsduify`);
  // }

}
