import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-css-setting',
  templateUrl: './add-css-setting.component.html',
  styleUrls: ['./add-css-setting.component.scss']
})
export class AddCssSettingComponent implements OnInit {
  public isLoading = false;
  public model: any = { settingName: '', totalBoxes: '', orientationType: 0, displayOnlyCss: '', lotteryCss: '' };
  settingId: any = '';
  userId: any = '';
  types = [{ name: 'Select Orientation', id: 0 },
  { name: 'Type 1', id: 1 },
  { name: 'Type 2', id: 2 },
  { name: 'Type 3', id: 3 }];

  constructor(private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private actRoute: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.service.addCollpaseOnPageMove();
    this.userId = localStorage.getItem('currentUser');
    this.settingId = this.actRoute.snapshot.params['id'];
    if (this.settingId) {
      this.GetCss(this.settingId);
    }
  }

  async Submit() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      if (!this.settingId) {
        let res: any = await this.service.addCSS(this.model);
        if (res.IsSuccess == true) {
          Swal.fire(
            'Success',
            res.Message,
            'success'
          ).then(async (result) => {
            this.router.navigate([`/setting_master`]);
          });
        } else {
          console.log(res.Message);
        }
      }
      else {
        this.model.id = this.settingId;
        let res: any = await this.service.updateCSS(this.model);
        if (res.IsSuccess == true) {
          Swal.fire(
            'Success',
            res.Message,
            'success'
          ).then(async (result) => {
            this.router.navigate([`/setting_master`]);
          });
        } else {
          console.log(res.Message);
        }
      }
      this.ngxService.stop();
      this.isLoading = false;
    } catch (e) {
      this.isLoading = false;
      this.ngxService.stop();
    }
  }

  async GetCss(id: any) {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.getCss(id);
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess) {
        if (res.Data) {
          this.model = res.Data;
        }
      } else {
        console.log(res.message);
      }
    } catch (e) {
      this.isLoading = false;
      this.ngxService.stop();
    }
  }
}
