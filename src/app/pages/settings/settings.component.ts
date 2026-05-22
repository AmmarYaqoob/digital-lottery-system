import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {
  cssSettings = [];
  public isLoading = false;
  userId: any;
  AUMGridOptions: any;

  constructor(private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router) {
  }

  ngOnInit(): void {
    this.service.addCollpaseOnPageMove();
    let userObj = localStorage.getItem('currentUser');
    let currentUser = userObj != null ? JSON.parse(userObj) : {}
    this.userId = currentUser.id;
    this.clicked = this.clicked.bind(this);
    this.GetCssSettings();
  }

  clicked(e: any) {
    e.event.preventDefault();
    if (e.event.currentTarget.className.includes('dx-icon-edit')) {
      this.router.navigate([`/editsetting_master/${e.row.key}`]);
    }
    console.log(e);
  }

  async GetCssSettings() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.getAllCSS(false);
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess) {
        this.cssSettings = res.Data;
        this.isLoading = false;
      } else {
        console.log(res.Message);
      }
    } catch (e) {
      this.ngxService.stop();
    }
  }

}
