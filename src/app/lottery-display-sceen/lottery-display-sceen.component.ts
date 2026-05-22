import { Component, OnInit } from '@angular/core';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ApiService } from '../pages/api.service';

@Component({
  selector: 'app-lottery-display-sceen',
  templateUrl: './lottery-display-sceen.component.html',
  styleUrls: ['./lottery-display-sceen.component.scss']
})
export class LotteryDisplaySceenComponent implements OnInit {
  lotteries: any = [];
  public isLoading = false;
  boxCount = 5;
  currentUser: any;

  constructor(private ngxService: NgxUiLoaderService,
    private service: ApiService,
    ) {
    
  }

  ngOnInit(): void {
    let userObj = localStorage.getItem('currentUser');
    this.currentUser = userObj != null ? JSON.parse(userObj) : {}
    this.GetLotteries();

    // this.socketService.socket.on("ClientGetLotteries", (res: any) => {
    //   this.isLoading = false;
    //   this.ngxService.stop();
    //   if (res.IsSuccess) {
    //     this.lotteries = [...res.Data.data];
    //     this.lotteries = this.lotteries.splice(0, this.boxCount);
    //     if (res.Data.data2 && res.Data.data2.length) {
    //       this.lotteries.map((y: any) => {
    //         let i = res.Data.data2.findIndex((x: any) => x.lottery_id == y.id);
    //         if (i != -1) {
    //           y.isMapped = true;
    //           y.is_new = res.Data.data2[i].is_new
    //         }
    //       })
    //     }
    //     this.isLoading = false;
    //   } else {
    //     console.log(res.Message);
    //   }
    // })

  }

  // async GetLotteries() {
  //   try {
  //     this.ngxService.start();
  //     this.isLoading = true;
  //     this.socketService.getStoreLotteriesMapping(this.currentUser.store_id);
  //     this.socketService._getdata()
  //   } catch (e) {
  //     this.ngxService.stop();
  //   }
  // }


  async GetLotteries() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      // this.socketService.getStoreLotteriesMapping(this.currentUser.store_id);
      debugger
      this.isLoading = false;
      this.ngxService.stop();
      let res: any;
      // await setTimeout(() => {
      //   res = this.socketService._getdata()
      //   this.lotteries = [...res.Data.data];
      //   this.lotteries = this.lotteries.splice(0, this.boxCount);
      //   if (res.Data.data2 && res.Data.data2.length) {
      //     this.lotteries.map((y: any) => {
      //       let i = res.Data.data2.findIndex((x: any) => x.lottery_id == y.id);
      //       if (i != -1) {
      //         y.isMapped = true;
      //         y.is_new = res.Data.data2[i].is_new
      //       }
      //     })
      //   }
      // }, 500);
     
    } catch (e) {
      this.ngxService.stop();
    }
  }

}
