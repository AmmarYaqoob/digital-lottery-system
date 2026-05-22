import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Socket } from 'ngx-socket-io';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-lottery-display-setting',
  templateUrl: './lottery-display-setting.component.html',
  styleUrls: ['./lottery-display-setting.component.scss']
})
export class LotteryDisplaySettingComponent implements OnInit {
  model: any = { fontandsize_boxnumber: '', background_boxnumber: '', font_pricetag: '', background_pricetag: '', background_screen: '', };
  public isLoading = false;
  currentUser: any = {};

  constructor(private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router,
    private actRoute: ActivatedRoute) { }

  ngOnInit(): void {
    let userObj = localStorage.getItem('currentUser');
    this.currentUser = userObj != null ? JSON.parse(userObj) : {};
    this.Get();
  }

  async Get() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.GetLotteryDisplaySettings({ store_id: this.currentUser.store_id });
      if (res.IsSuccess) {
        this.model = res.Data;
      }
      this.ngxService.stop();
      this.isLoading = false;
    } catch (e) {
      this.ngxService.stop();
      this.isLoading = false;
    }
  }

  async Submit() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      this.model.store_id = this.currentUser.store_id
      let res: any = await this.service.SaveLotteryDisplaySettings(this.model);
      if (res.IsSuccess) {
        this.model = res.Data;
      }
      this.ngxService.stop();
      this.isLoading = false;
    } catch (e) {
      this.ngxService.stop();
      this.isLoading = false;
    }
  }
}
