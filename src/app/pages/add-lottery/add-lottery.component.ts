import { HttpEventType, HttpResponse } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Observable } from 'rxjs';
import Swal from 'sweetalert2';
import { ApiService } from '../api.service';
import { states } from '../../general/states';

@Component({
  selector: 'app-add-lottery',
  templateUrl: './add-lottery.component.html',
  styleUrls: ['./add-lottery.component.scss']
})
export class AddLotteryComponent implements OnInit {

  public isLoading = false;
  public model: any = {
    vendor: "",
    game_number: "",
    game_description: "",
    ticket_value: "",
    no_of_tickets: "",
    img_url: "",
    display_price: "",
    pack_value: "",
    pack_cost: "",
    upc_code: "",
    is_big_lottery: -1,
    state: -1
  };
  user: any;
  lotteryId: any;
  isbiglotterydropdown = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  stateList = states

  selectedFiles?: FileList;
  currentFile?: File;
  progress = 0;
  message = '';
  fileInfos?: Observable<any>;

  @ViewChild("img_url") fileElement?: ElementRef;

  constructor(
    private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router,
    private actRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.service.addCollpaseOnPageMove();
    let userObj = localStorage.getItem('currentUser');
    this.user = userObj != null ? JSON.parse(userObj) : {}
    this.lotteryId = this.actRoute.snapshot.params['id'];
    if (this.lotteryId) {
      this.GetLottery(this.lotteryId);
    }
  }

  async Submit(f: any) {
    try {
      if (f && f.valid) {
        if (!this.lotteryId) {

          if (this.selectedFiles && this.selectedFiles.length > 0) {
            this.ngxService.start();
            this.isLoading = true;

            const file: File | null = this.selectedFiles.item(0);
            if (file) {
              this.currentFile = file;

              let res: any = await this.service.addLottery(this.model);
              if (res.IsSuccess) {
                await this.service.uploadLotteryImage(this.currentFile, res.Data.id).then(x => {
                  this.ngxService.stop();
                  this.isLoading = false;
                  Swal.fire({
                    title: 'Success',
                    text: res.Message,
                    icon: 'success',
                  }).then(async (result) => {
                    this.router.navigate([`/lotteries`]);
                  })
                });

              } else {
                this.ngxService.stop();
                this.isLoading = false;
                Swal.fire({
                  title: 'Info',
                  text: res.Message,
                  icon: 'error',
                }).then(async (result) => {
                })
              }

            }
          }
          else {
            Swal.fire({
              title: 'Warning',
              text: 'Please select an image!',
              icon: 'warning',
            })
          }
        } else {
          this.ngxService.start();
          this.isLoading = true;
          this.model.id = this.lotteryId;
          let res: any = await this.service.updateLottery(this.model);
          if (res.IsSuccess) {
            if (this.selectedFiles && this.selectedFiles.length > 0) {
              const file: File | null = this.selectedFiles.item(0);
              if (file) {
                this.currentFile = file;
                await this.service.uploadLotteryImage(this.currentFile, res.Data.id).then(x => {

                  this.ngxService.stop();
                  this.isLoading = false;

                  Swal.fire({
                    title: 'Updated',
                    text: res.Message,
                    icon: 'success',
                  }).then(async (result) => {
                    this.router.navigate([`/lotteries`]);
                  })
                });
              }
            }
            else {

              this.ngxService.stop();
              this.isLoading = false;

              Swal.fire({
                title: 'Updated',
                text: res.Message,
                icon: 'success',
              }).then(async (result) => {
                this.router.navigate([`/lotteries`]);
              })
            }
          } else {
            this.ngxService.stop();
            this.isLoading = false;
            Swal.fire({
              title: 'Info',
              text: res.Message,
              icon: 'error',
            }).then(async (result) => {
            })
          }
        }
      }
    } catch (e) {
      this.ngxService.stop();
      this.isLoading = false;
    }
  }

  async GetLottery(id: any) {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.getLottery(id);
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess) {
        this.model = res.Data;
        if (this.fileElement)
          this.fileElement.nativeElement.innerHTML = "text.png";
      } else {
        console.log(res.message);
      }
    } catch (e) {
      this.isLoading = false;
      this.ngxService.stop();
    }
  }

  selectFile(event: any): void {
    this.selectedFiles = event.target.files;
  }

  // upload(): void {
  //   this.ngxService.start();
  //   this.isLoading = true;
  //   if (this.selectedFiles) {
  //     const file: File | null = this.selectedFiles.item(0);
  //     if (file) {
  //       this.currentFile = file;
  //       this.service.uploadLotteryImage(this.currentFile, this.lotteryId).subscribe(
  //         (event: any) => {
  //           if (event instanceof HttpResponse) {
  //             this.message = event.body.message;
  //             this.fileInfos = this.service.getLotteryImages();
  //           }
  //         },
  //         (err: any) => {
  //           console.log(err);
  //           this.progress = 0;
  //           if (err.error && err.error.message) {
  //             this.message = err.error.message;
  //           } else {
  //             this.message = 'Could not upload the file!';
  //           }
  //           this.currentFile = undefined;
  //         });
  //     }
  //     this.selectedFiles = undefined;
  //   }
  // }

}
