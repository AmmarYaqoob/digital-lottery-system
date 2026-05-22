import { Component, ElementRef, EventEmitter, Inject, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SocketService } from 'src/app/socket.service';
import { ApiService } from '../../api.service';
import { Socket } from 'ngx-socket-io';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-lottery-display',
  templateUrl: './lottery-display.component.html',
  styleUrls: ['./lottery-display.component.scss']
})
export class LotteryDisplayComponent implements OnInit {
  @ViewChild('myDiv') myDiv: any;

  lotteries: any = [];
  boxLimit: any = Array(70).fill(0).map((x, i) => i);
  public isLoading = false;
  boxCount = 5;
  model: any = { lotteryNumber: '', is_new: '' }
  settings: any = {};
  disabled = true;
  currentUser: any;
  isAdminScreen = true;
  num: any;
  num2: any;
  secondScreen: any;
  screen1: any;
  screen2: any;
  showPage2Boxes = false;
  isDualScreenForSecondPage = false;
  storeData: any = {};
  interval: any;
  onDataUpdate: EventEmitter<any> = new EventEmitter<any>();

  constructor(private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router, private socket: Socket,
    private actRoute: ActivatedRoute, @Inject(DOCUMENT) document: Document
  ) {
    

    this.socket.fromEvent('Client2GetLotteries').subscribe((res: any) => {
      let param = this.actRoute.snapshot.params['id'];;
      let store_id = param;
      console.log('currentUser.store_id', store_id);
      store_id = store_id.split('-')[0];
      if(res.IsSuccess && res.Data.storeData.store_id == store_id) {
        console.log('Store ID', res.Data.storeData.store_id);
        this.socket.on("ClientGetStoreId", (res: any) => {
          debugger;
          this.GetLotteries();
        });
        this.ngxService.stop();
        if (res.IsSuccess) {
          this.lotteries = [...res.Data.data];
          this.num = parseInt(res.Data.storeData.box_limit);
          this.storeData = res.Data.storeData;
          this.boxLimit = Array(this.num).fill(0).map((x, i) => { return { num: i + 1, isModified: false } });
          if (res.Data.data2 && res.Data.data2.length) {
            res.Data.data2.map((y: any) => {
              let lot = this.lotteries.find((x: any) => x.id == y.lottery_id)
              y.is_big_lottery = lot ? lot.is_big_lottery : 0;
            });
            this.boxLimit.map((y: any) => {
              let i = res.Data.data2.findIndex((x: any) => x.box_num == y.num);
              if (i != -1) {
                y.isMapped = false;
                if (res.Data.data2[i].game_number) {
                  y.isMapped = true;
                }
                y.is_new = res.Data.data2[i].is_new;
                y.is_big_lottery = res.Data.data2[i].is_big_lottery == '0' ? false : true;
                y.gameNumber = res.Data.data2[i].game_number;
              }
            });
            this.boxLimit.map((y: any) => {
              let i2 = this.lotteries.findIndex((x: any) => x.game_number == y.gameNumber);
              if (i2 != -1) {
                y.display_price = this.lotteries[i2].display_price;
                y.img_url = this.lotteries[i2].img_url;
              }
            });
          }
          let store_id = this.actRoute.snapshot.params['id'];
          // if (store_id.indexOf('ddd') != -1) {
          if (param.indexOf('-1') != -1 || param.indexOf('-2') != -1) {
            let split = Math.round(this.num / 2);
            this.num2 = this.num - split;
            this.num = split;
            this.screen1 = this.boxLimit.slice(0, this.num);
            if (store_id.indexOf('-2') != -1) {
              this.screen2 = this.boxLimit.slice(this.num, this.boxLimit.length);
              this.showPage2Boxes = true;
              setTimeout(() => {
                this.GenerateBoxes(this.storeData, true);
              });
            } else {
              setTimeout(() => {
                this.GenerateBoxes(this.storeData, false);
              });
            }
          } else {
            this.screen1 = this.boxLimit;
            setTimeout(() => {
              this.GenerateBoxes(this.storeData, false);
            });
          }
          this.isLoading = false;
        } else {
          console.log(res.Message);
        }
      }
    });
  }

  // constructor(private ngxService: NgxUiLoaderService,
  //   private service: ApiService,
  //   private router: Router, private socket: Socket,
  //   private actRoute: ActivatedRoute, @Inject(DOCUMENT) document: Document) {
  //   this.socket.on("Client2GetLotteries", (res: any) => {
  //     this.socket.on("ClientGetStoreId", (res: any) => {
  //       debugger;
  //       this.GetLotteries();
  //     });
  //     this.ngxService.stop();
  //     if (res.IsSuccess) {
  //       this.lotteries = [...res.Data.data];
  //       this.num = parseInt(res.Data.storeData.box_limit);
  //       this.storeData = res.Data.storeData;
  //       this.boxLimit = Array(this.num).fill(0).map((x, i) => { return { num: i + 1, isModified: false } });
  //       if (res.Data.data2 && res.Data.data2.length) {
  //         res.Data.data2.map((y: any) => {
  //           let lot = this.lotteries.find((x: any) => x.id == y.lottery_id)
  //           y.is_big_lottery = lot ? lot.is_big_lottery : 0;
  //         });
  //         this.boxLimit.map((y: any) => {
  //           let i = res.Data.data2.findIndex((x: any) => x.box_num == y.num);
  //           if (i != -1) {
  //             y.isMapped = false;
  //             if (res.Data.data2[i].game_number) {
  //               y.isMapped = true;
  //             }
  //             y.is_new = res.Data.data2[i].is_new;
  //             y.is_big_lottery = res.Data.data2[i].is_big_lottery == '0' ? false : true;
  //             y.gameNumber = res.Data.data2[i].game_number;
  //           }
  //         });
  //         this.boxLimit.map((y: any) => {
  //           let i2 = this.lotteries.findIndex((x: any) => x.game_number == y.gameNumber);
  //           if (i2 != -1) {
  //             y.display_price = this.lotteries[i2].display_price;
  //             y.img_url = this.lotteries[i2].img_url;
  //           }
  //         });

  //         // setTimeout(() => {
  //         //   this.GenerateBoxes(this.storeData);
  //         // });
  //       }
  //       let store_id = this.actRoute.snapshot.params['id'];
  //       if (store_id.indexOf('ddd') != -1) {
  //         let split = Math.round(this.num / 2);
  //         this.num2 = this.num - split;
  //         this.num = split;
  //         this.screen1 = this.boxLimit.slice(0, this.num);
  //         if (store_id.indexOf('p2') != -1) {
  //           this.screen2 = this.boxLimit.slice(this.num, this.boxLimit.length);
  //           this.showPage2Boxes = true;
  //           setTimeout(() => {
  //             this.GenerateBoxes(this.storeData, true);
  //           });
  //         } else {
  //           setTimeout(() => {
  //             this.GenerateBoxes(this.storeData, false);
  //           });
  //         }
  //       } else {
  //         this.screen1 = this.boxLimit;
  //         setTimeout(() => {
  //           this.GenerateBoxes(this.storeData, false);
  //         });
  //       }
  //       // if (this.screen1.length == 1) {
  //       //   setInterval(() => {
  //       //     this.GetLotteries();
  //       //   }, 50 * 1000)
  //       // } else {
  //       //   setInterval(() => {
  //       //     this.GetLotteries();
  //       //   }, 40 * 1000)
  //       // }

  //       this.isLoading = false;
  //     } else {
  //       console.log(res.Message);
  //     }
  //   });
  // }

  async ngOnInit() {
    let userObj = localStorage.getItem('currentUser');
    this.currentUser = userObj != null ? JSON.parse(userObj) : {};
    this.service.addCollpaseOnPageMove();
    this.isAdminScreen = this.router.url.includes("lottery") ? true : false;
    this.boxLimit = [];
    let store_id = this.actRoute.snapshot.params['id'];
    if (store_id) {
      this.currentUser.store_id = store_id;
    }

    localStorage.setItem('store_id', this.currentUser.store_id);
    // this.socket.on("Client2GetLotteries", (res: any) => {
    //   this.socket.on("ClientGetStoreId", (res: any) => {
    //     debugger;
    //     this.GetLotteries();
    //   });
    //   this.ngxService.stop();
    //   if (res.IsSuccess) {
    //     this.lotteries = [...res.Data.data];
    //     this.num = parseInt(res.Data.storeData.box_limit);
    //     this.storeData = res.Data.storeData;
    //     this.boxLimit = Array(this.num).fill(0).map((x, i) => { return { num: i + 1, isModified: false } });
    //     if (res.Data.data2 && res.Data.data2.length) {
    //       res.Data.data2.map((y: any) => {
    //         let lot = this.lotteries.find((x: any) => x.id == y.lottery_id)
    //         y.is_big_lottery = lot ? lot.is_big_lottery : 0;
    //       });
    //       this.boxLimit.map((y: any) => {
    //         let i = res.Data.data2.findIndex((x: any) => x.box_num == y.num);
    //         if (i != -1) {
    //           y.isMapped = false;
    //           if (res.Data.data2[i].game_number) {
    //             y.isMapped = true;
    //           }
    //           y.is_new = res.Data.data2[i].is_new;
    //           y.is_big_lottery = res.Data.data2[i].is_big_lottery == '0' ? false : true;
    //           y.gameNumber = res.Data.data2[i].game_number;
    //         }
    //       });
    //       this.boxLimit.map((y: any) => {
    //         let i2 = this.lotteries.findIndex((x: any) => x.game_number == y.gameNumber);
    //         if (i2 != -1) {
    //           y.display_price = this.lotteries[i2].display_price;
    //           y.img_url = this.lotteries[i2].img_url;
    //         }
    //       });
    //     }
    //     let store_id = this.actRoute.snapshot.params['id'];
    //     if (store_id.indexOf('ddd') != -1) {
    //       let split = Math.round(this.num / 2);
    //       this.num2 = this.num - split;
    //       this.num = split;
    //       this.screen1 = this.boxLimit.slice(0, this.num);
    //       if (store_id.indexOf('p2') != -1) {
    //         this.screen2 = this.boxLimit.slice(this.num, this.boxLimit.length);
    //         this.showPage2Boxes = true;
    //         setTimeout(() => {
    //           this.GenerateBoxes(this.storeData, true);
    //         });
    //       } else {
    //         setTimeout(() => {
    //           this.GenerateBoxes(this.storeData, false);
    //         });
    //       }
    //     } else {
    //       this.screen1 = this.boxLimit;
    //       setTimeout(() => {
    //         this.GenerateBoxes(this.storeData, false);
    //       });
    //     }
    //     this.isLoading = false;
    //   } else {
    //     console.log(res.Message);
    //   }
    // });
    this.ngxService.start();
    this.isLoading = true;
    this.GetLotteries();
    await this.GetSettings()

    document.addEventListener('keydown', function (event) {
      if (event.keyCode === 122) { // F11 key code
        location.reload();
      }
    });
  }

  go_full_screen() {
    var elem: any = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    }
  }

  async GetLotteries() {
    try {
      this.socket.emit('GetStoreLotteriesMapping', this.currentUser.store_id);
    } catch (e) {
      this.ngxService.stop();
    }
  }

  async GetSettings() {
    try {
      // this.ngxService.start();
      // this.isLoading = true;
      let res: any = await this.service.GetLotteryDisplaySettings({ store_id: this.currentUser.store_id });
      if (res.IsSuccess) {
        this.settings = res.Data;
      }
      this.ngxService.stop();
      this.isLoading = false;
    } catch (e) {
      this.ngxService.stop();
      this.isLoading = false;
    }
  }

  GenerateBoxes(store: any, isDualScreen: any) {
    const body: any = document.getElementsByTagName('body');
    body[0].classList.add('overflow-hidden');
    const lotteryContainer: any = document.getElementById('lottery-container');
    lotteryContainer.innerHTML = ''
    const numberOfBoxes = this.screen1.length; // Specify the number of boxes you want

    let rows = Math.ceil(Math.sqrt(numberOfBoxes));
    let columns = Math.ceil(numberOfBoxes / rows);

    if (store.screen_orientation == 1) {// Landscape screen
      if (numberOfBoxes == 11 || numberOfBoxes == 12) {
        rows = 3;
        columns = 4;
      } else if (numberOfBoxes == 16) {
        rows = 4;
        columns = 4;
      } else if (numberOfBoxes == 18) {
        rows = 3;
        columns = 6;
      } else if (numberOfBoxes == 24) {
        rows = 4;
        columns = 6;
      } else if (numberOfBoxes == 28) {
        rows = 4;
        columns = 7;
      } else if (numberOfBoxes == 32) {
        rows = 4;
        columns = 8;
      } else if (numberOfBoxes == 36) {
        rows = 6;
        columns = 6;
      } else if (numberOfBoxes == 40) {
        rows = 5;
        columns = 8;
      } else if (numberOfBoxes == 45) {
        rows = 5;
        columns = 9;
      } else if (numberOfBoxes == 48) {
        rows = 6;
        columns = 8;
      } else if (numberOfBoxes == 50) {
        rows = 5;
        columns = 10;
      } else if (numberOfBoxes == 52 || numberOfBoxes == 54 || numberOfBoxes == 55) {
        rows = 5;
        columns = 11;
      } else if (numberOfBoxes == 56 || numberOfBoxes == 60) {
        rows = 6;
        columns = 10;
      } else if (numberOfBoxes == 66) {
        rows = 6;
        columns = 11;
      } else if (numberOfBoxes == 70) {
        rows = 7;
        columns = 10;
      } else if (numberOfBoxes == 72) {
        rows = 6;
        columns = 12;
      } else if (numberOfBoxes == 77) {
        rows = 7;
        columns = 11;
      } else if (numberOfBoxes == 80 || numberOfBoxes == 88 || numberOfBoxes == 91) {
        rows = 7;
        columns = 13;
      } else if (numberOfBoxes == 98) {
        rows = 7;
        columns = 14;
      }
    } else { // Portrait
      if (numberOfBoxes == 70) {
        rows = 12;
        columns = 6;
      } else if (numberOfBoxes == 50) {
        rows = 10;
        columns = 5;
      } else if (numberOfBoxes == 24) {
        rows = 6;
        columns = 4;
      } else if (numberOfBoxes == 28) {
        rows = 7;
        columns = 4;
      } else if (numberOfBoxes == 32) {
        rows = 8;
        columns = 4;
      } else if (numberOfBoxes == 36) {
        rows = 9;
        columns = 4;
      } else if (numberOfBoxes == 40) {
        rows = 10;
        columns = 4;
      } else if (numberOfBoxes == 45) {
        rows = 9;
        columns = 5;
      } else if (numberOfBoxes == 48) {
        rows = 8;
        columns = 6;
      } else if (numberOfBoxes == 60) {
        rows = 10;
        columns = 6;
      } else if (numberOfBoxes == 77) {
        rows = 11;
        columns = 7;
      } else if (numberOfBoxes == 80) {
        rows = 10;
        columns = 8;
      } else if (numberOfBoxes == 88) {
        rows = 11;
        columns = 8;
      }
    }

    lotteryContainer.style.setProperty('--rows', rows);
    lotteryContainer.style.setProperty('--columns', columns);

    let containerWidth = window.innerHeight;
    let containerHeight = window.innerWidth;

    // Advertisement part
    if (store.screen_orientation == 1) { // landscape screen
      lotteryContainer.style.width = '100vw';
      lotteryContainer.style.height = '100vh';
      lotteryContainer.style.transform = 'rotate(0deg)';
      lotteryContainer.style.setProperty('--rows', columns);
      lotteryContainer.style.setProperty('--columns', rows);
      containerWidth = window.innerWidth;
      containerHeight = window.innerHeight;
      if (store.is_advertisement && store.is_advertisement != 0) {
        let height = '92.7vh', mtop = '-56px', top = '0';
        let strip: any = document.getElementsByClassName('strip');
        strip[0].children[0].style.width = '100%';
        strip[0].style.transform = 'rotate(0deg)';
        lotteryContainer.style.height = '87vh';
        if (store.advertisementPositionValue == 0) { // bottom advertisement bar
          // lotteryContainer.style.height = height;
          // lotteryContainer.style['margin-top'] = '-56px';
          lotteryContainer.style['margin-top'] = '-7.3%';
          // lotteryContainer.style['margin-left'] = '3px';
          strip[0].style.top = 'inherit';
          strip[0].style.bottom = 0;
          // if (numberOfBoxes == 36) { // for testing purpose only for verifying the advertisement bar
          //   lotteryContainer.style.height = '87vh';
          //   lotteryContainer.style['margin-top'] = '-7.3%';
          // }
        } else { // top advertisement bar
          // lotteryContainer.style.height = height;
          // lotteryContainer.style['margin-top'] = '56px';
          lotteryContainer.style['margin-top'] = '7%';
          strip[0].style.top = '-2px';
          // if (numberOfBoxes == 36) { // for testing purpose only for verifying the advertisement bar
          //   lotteryContainer.style.height = '87vh';
          //   lotteryContainer.style['margin-top'] = '7.3%';
          // }
        }
      }
    } else { //Portrait
      if (store.is_advertisement && store.is_advertisement != 0) {
        let height = '96vw', mleft = '50px', left = '-48.2%';
        let strip: any = document.getElementsByClassName('strip');
        if (store.advertisementPositionValue == 0) {
          lotteryContainer.style.height = height;
          lotteryContainer.style['margin-right'] = mleft;
          strip[0].style.right = left;
        } else {
          lotteryContainer.style.height = height;
          lotteryContainer.style['margin-left'] = mleft;
          strip[0].style.left = '-49.6%';
        }
      }
    }

    let boxWidth: any = ((containerWidth - 10 * (columns + 1)) / columns) + 10;
    let boxHeight: any = (((containerHeight - 10 * (rows + 1)) / rows) + 9);
    if (store.is_advertisement && store.is_advertisement != 0) {
      if (numberOfBoxes == 36) {
        let strip: any = document.getElementsByClassName('strip')[0];
        strip.style.height = '12.99vh';
      }
      boxHeight = boxHeight - 10;
      if (store.screen_orientation == 1) { // Landscape
        if (numberOfBoxes == 11 || numberOfBoxes == 12 || numberOfBoxes == 18) {
          boxHeight = boxHeight - 20;
        } else if (numberOfBoxes == 14 || numberOfBoxes == 16 || numberOfBoxes == 24 || numberOfBoxes == 28 || numberOfBoxes == 32) {
          boxHeight = boxHeight - 13;
        } else if (numberOfBoxes == 20 || numberOfBoxes == 40 || numberOfBoxes == 45 || numberOfBoxes == 50 || numberOfBoxes == 52 || numberOfBoxes == 54 || numberOfBoxes == 55) {
          boxHeight = boxHeight - 9;
        } else if (numberOfBoxes == 48 || numberOfBoxes == 66 || numberOfBoxes == 72) {
          boxHeight = boxHeight - 7;
        } else if (numberOfBoxes == 24 || numberOfBoxes == 77 || numberOfBoxes == 70 || numberOfBoxes == 80 || numberOfBoxes == 88 || numberOfBoxes == 91) {
          boxHeight = boxHeight - 4;
        } else if (numberOfBoxes == 36) {
          boxHeight = '14.3vh';
        } else {
          boxHeight = boxHeight - 7;
        }
      }
    } else {
      if (numberOfBoxes == 48 || numberOfBoxes == 55 || numberOfBoxes == 60 || numberOfBoxes == 66 || numberOfBoxes == 70 || numberOfBoxes == 72 || numberOfBoxes == 77 || numberOfBoxes == 80 || numberOfBoxes == 88 || numberOfBoxes == 91) {
        boxWidth = ((containerWidth - 10 * (columns + 1)) / columns) + 9;
        boxHeight = ((containerHeight - 10 * (rows + 1)) / rows) + 9;
      }
    }

    if (store.screen_orientation == 1) { // Landscape
      if (numberOfBoxes == 18 || numberOfBoxes == 24 || numberOfBoxes == 28 || numberOfBoxes == 40 || numberOfBoxes == 45 || numberOfBoxes == 48 || numberOfBoxes == 50 || numberOfBoxes == 56 || numberOfBoxes == 60) {
        boxWidth = ((containerWidth - 10 * (columns + 1)) / columns) + 9;
      } else if (numberOfBoxes == 52 || numberOfBoxes == 54 || numberOfBoxes == 55 || numberOfBoxes == 66 || numberOfBoxes == 70 || numberOfBoxes == 72 || numberOfBoxes == 80 || numberOfBoxes == 88 || numberOfBoxes == 91 || numberOfBoxes == 98) {
        boxWidth = (((containerWidth - 10 * (columns + 1)) / columns) + 9) - 0.5;
      } else if (numberOfBoxes == 32) {
        boxWidth = ((containerWidth - 10 * (columns + 1)) / columns) + 9 + 0.1;
      } else if (numberOfBoxes == 36) {
        boxWidth = ((containerWidth - 10 * (columns + 1)) / columns) + 9 + 0.5;
      } else if (numberOfBoxes == 77) {
        boxWidth = ((containerWidth - 10 * (columns + 1)) / columns) + 9 - 0.1;
      }
    } else {// Portrait
      if (numberOfBoxes == 48 || numberOfBoxes == 52 || numberOfBoxes == 54 || numberOfBoxes == 55 || numberOfBoxes == 56 || numberOfBoxes == 60 || numberOfBoxes == 66 || numberOfBoxes == 70 || numberOfBoxes == 72 || numberOfBoxes == 77 || numberOfBoxes == 80 || numberOfBoxes == 88) {
        boxWidth = ((containerWidth - 10 * (columns + 1)) / columns) + 9.2;
      } else if (numberOfBoxes == 91 || numberOfBoxes == 98) {
        boxWidth = ((containerWidth - 10 * (columns + 1)) / columns) + 8.7;
      }
    }

    let data = [];
    this.isDualScreenForSecondPage = isDualScreen
    if (isDualScreen) data = this.screen2;
    else data = this.screen1;

    for (let i = 0; i < data.length; i++) {
      let box = data[i];
      const lotteryDiv = document.createElement('div');

      const lotteryDivChild = document.createElement('div');
      if (box && box.is_big_lottery) {
        lotteryDivChild.className = 'lottery is_big_lottery';
      } else {
        lotteryDivChild.className = 'lottery';
      }
      lotteryDivChild.style.width = `${boxWidth}px`;
      lotteryDivChild.style.height = `${boxHeight}px`;
      let h = boxHeight.toString();
      if (h && h.includes('vh')) {
        lotteryDivChild.style.height = boxHeight;
      }
      if (numberOfBoxes == 1) {
        lotteryDivChild.style.width = `100vw`;
        lotteryDivChild.style.height = `100vh`;
      }

      const lotteryDivChild2 = document.createElement('div');
      lotteryDivChild2.className = 'lottery-inner';
      // const lotteryImg = document.createElement('img');
      // lotteryImg.src = '../../assets/img/default.jpg';
      let lotteryImg: any = '';
      if (box) {
        if (box.img_url && (box.img_url.includes('m4v') || box.img_url.includes('avi') || box.img_url.includes('mpg') || box.img_url.includes('mp4') || box.img_url.includes('webm') || box.img_url.includes('ogg'))) {
          lotteryImg = document.createElement('video');
          lotteryImg.style.height = '100%';
          lotteryImg.style.width = '100%';
          lotteryImg.src = box.img_url;
          lotteryImg.controls = false;
          lotteryImg.muted = true;
          lotteryImg.loop = true;
          lotteryImg.autoplay = true;
        } else {
          lotteryImg = document.createElement('img');
          lotteryImg.src = '../../assets/img/default.jpg';
          lotteryImg.src = box.img_url ? box.img_url : '../../assets/img/default.jpg';
          lotteryImg.alt = `Lottery ${i}`;
        }
      }

      // Indexes of the box
      const numberDiv: any = document.createElement('div');
      numberDiv.className = 'indexes';
      switch (this.settings.fontandsize_boxnumber) {
        case '12px':
          numberDiv.style.fontSize = this.settings.fontandsize_boxnumber;
          numberDiv.style.width = '24px';
          numberDiv.style.height = '24px';
          numberDiv.style.background = this.settings.background_boxnumber;
          break;
        case '16px':
          numberDiv.style.fontSize = this.settings.fontandsize_boxnumber;
          numberDiv.style.width = '26px';
          numberDiv.style.height = '26px';
          numberDiv.style.background = this.settings.background_boxnumber;
          break;
        case '18px':
          numberDiv.style.fontSize = this.settings.fontandsize_boxnumber;
          numberDiv.style.width = '30px';
          numberDiv.style.height = '30px';
          numberDiv.style.background = this.settings.background_boxnumber;
          break;
        default:
          numberDiv.style.width = '24px';
          numberDiv.style.height = '24px';
          numberDiv.style.background = '#333';
          break
      }
      if (isDualScreen) numberDiv.textContent = this.screen2.length + i + 1;
      else numberDiv.textContent = i + 1;

      // Create the div element
      const priceTag = document.createElement('div');
      priceTag.classList.add('ribbon');
      // Create the span element
      const span = document.createElement('span');
      span.style.width = '110px';
      span.style.left = '-41px';
      span.textContent = '$0';
      if (box) {
        span.textContent = '$' + (box.display_price ? box.display_price : 0);
      }
      if (this.settings.font_pricetag || this.settings.background_pricetag) {
        span.style.fontSize = this.settings.font_pricetag;
        span.style.background = this.settings.background_pricetag;
      }
      priceTag.appendChild(span);

      const isNewDiv = document.createElement('div');
      isNewDiv.classList.add('new');
      isNewDiv.textContent = 'New';

      const flippedDiv = document.createElement('div');
      flippedDiv.classList.add('flip-card-back');
      const img = document.createElement('img');
      img.src = '../../assets/img/bigticket.png';
      img.alt = 'Avatar';
      img.style.height = '33vh';
      flippedDiv.appendChild(img);

      lotteryDivChild2.appendChild(lotteryImg);
      lotteryDivChild.appendChild(lotteryDivChild2);
      if (numberOfBoxes != 1) {
        lotteryDivChild.appendChild(numberDiv);
        lotteryDivChild.appendChild(priceTag);
      }
      if (box && box.is_new) {
        lotteryDivChild.appendChild(isNewDiv);
      }

      lotteryDiv.appendChild(lotteryDivChild);
      lotteryContainer.appendChild(lotteryDiv);


      if (box && box.is_big_lottery) {
        if (this.interval) clearInterval(this.interval);
        this.interval = setInterval(() => {
          const box8: any = document.querySelector('.is_big_lottery');
          let img = box8.children[0].children[0];
          if (box8.classList.contains('flipped')) {
            if (box) {
              img.src = box.img_url ? box.img_url : '../../assets/img/default.jpg';
            }
            box8.classList.remove('flipped');
          } else {
            img.src = '../../assets/img/bigticket2.png';
            box8.classList.add('flipped');
          }
        }, 3000)

      }
    }
  }

}
