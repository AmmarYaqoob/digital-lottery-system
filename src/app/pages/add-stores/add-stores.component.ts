import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';
import { states } from '../../general/states';

@Component({
  selector: 'app-add-stores',
  templateUrl: './add-stores.component.html',
  styleUrls: ['./add-stores.component.scss']
})
export class AddStoresComponent implements OnInit {
  public isLoading = false;
  public model: any = { state: "", county: "", city: "", include_daily_paper: -1, is_display_with_scanning: -1, country: "", store_agent: "", lottery_result: -1, lottery_order: -1, screen_orientation: -1, screen_orientation_type: -1, displayOnlyCss: "", lotteryCss: "", box_limit: 24, is_dual: 0 };
  user: any;
  storeId: any = '';
  storeAgents = [{ name: 'Select Agent', id: 0 }, { name: 'Agent 1', id: 1 }, { name: 'Agent 2', id: 2 }];
  lotteryresults = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  lotteryorders = [{ text: 'Select Order', value: -1 }, { text: 'Ascending', value: 1 }, { text: 'Descending', value: 2 }];
  displaypaperworks = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  displayscanning = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  screenorientations = [{ text: 'Select Orientation', value: -1 }, { text: 'Landscape', value: 1 }, { text: 'Portrait', value: 2 }];
  dualScreen = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  advertisement = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  advertisementPosition = [{ text: 'Select Option', value: -1 }, { text: 'Top', value: 1 }, { text: 'Bottom', value: 0 }];
  screenorientationstype: any = [];
  stateList = states

  countries: any = [];
  states = [];
  counties = [];
  zipCodes: any = [];
  cities = [];
  lotterOrders = [];
  cssSettings: any = [];
  selectedFiles: any = [];
  selectedFiles2: any = [];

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
    this.storeId = this.actRoute.snapshot.params['id'];

    this.ngxService.start();
    this.isLoading = true;
    Promise.all([this.service.getCountries(), this.service.getZipcodes_w_c_s_c(), this.GetCssSettings()]).then((res: any) => {
      this.isLoading = false;
      this.ngxService.stop();
      if (res) {
        res[0].Data.unshift({ country_id: 0, country_name: 'Select Country' });
        this.countries = res[0].Data;
        this.zipCodes = res[1].Data;
      }
      if (this.storeId) {
        this.GetStore(this.storeId)
      }
    }).catch(() => {
      this.ngxService.stop();
      this.isLoading = false;
    });
  }

  async Submit(f: any) {
    try {
      if (f && f.valid) {
        this.ngxService.start();
        this.isLoading = true;
        if (!this.storeId) {
          this.model.state_id = 0;
          this.model.county_id = 0;
          this.model.city_id = 0;
          this.model.admin_id = this.user.id;
          let res: any = await this.service.addStore(this.model);
          if (res.IsSuccess) {
            this.model = { state_id: 0, county_id: 0, city_id: 0 };
            Swal.fire({
              title: 'Success',
              text: res.Message,
              icon: 'success',
            }).then(async (result) => {
              this.router.navigate([`/stores`]);
            })
          } else {
            Swal.fire({
              title: 'Info',
              text: res.Message,
              icon: 'error',
            }).then(async (result) => {
            })
          }
        } else {
          this.model.store_id = this.storeId;
          let res: any = await this.service.updateStore(this.model);
          this.ngxService.stop();
          this.isLoading = false;
          if (res.IsSuccess) {
            Swal.fire(
              'Updated!',
              res.Message,
              'success'
            )
          } else {
            console.log(res.message);
          }
        }
        if (this.selectedFiles && this.selectedFiles.length > 0) {
          const file: File | null = this.selectedFiles.item(0);
          if (file) {
            let currentFile = file;
            let imageRes = await this.service.uploadAdvertismentImage(currentFile, this.storeId, 'first');
            console.log(imageRes)
          }
        }
        if (this.selectedFiles2 && this.selectedFiles2.length > 0) {
          const file: File | null = this.selectedFiles2.item(0);
          if (file) {
            let currentFile = file;
            let imageRes = await this.service.uploadAdvertismentImage(currentFile, this.storeId, 'second');
            console.log(imageRes)
          }
        }
        this.ngxService.stop();
        this.isLoading = false;
      }
    } catch (e) {
      this.ngxService.stop();
      this.isLoading = false;
    }
  }

  async GetStore(id: any) {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.getStore(id);
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess) {
        this.model = res.Data;
      } else {
        console.log(res.message);
      }
    } catch (e) {
      this.isLoading = false;
      this.ngxService.stop();
    }
  }

  ZipCodeEvent(e: any) {
    let value = e.currentTarget.value;
    if (value.length > 3) {
      let zipCode = this.zipCodes.find((x: any) => { return x.zip_codes == value });
      console.log(zipCode)
      if (zipCode) {
        this.model.state_id = zipCode.state;
        this.model.county_id = zipCode.county;
        this.model.city_id = zipCode.primary_city;
      }
    }
  }

  async GetCountries() {
    try {
      let res: any = await this.service.getCountries();
      if (res.status == true) {
        this.isLoading = false;
      } else {
        console.log(res.message);
      }
    } catch (e) {
      this.ngxService.stop();
    }
  }

  async GetZipcodes_w_c_s_c() {
    try {
      let res: any = await this.service.getZipcodes_w_c_s_c();
      if (res.status == true) {
        this.isLoading = false;
      } else {
        console.log(res.message);
      }
    } catch (e) {
      this.ngxService.stop();
    }
  }

  async GetCssSettings() {
    try {
      let res: any = await this.service.getAllCSS(true);
      if (res.IsSuccess == true) {
        this.cssSettings = res.Data;
        this.screenorientationstype = res.cssDropdown;
      }
      this.screenorientationstype.unshift({
        text: 'Select Orientation Type', value: -1
      });

    } catch (e) {
      this.ngxService.stop();
    }
  }

  async SetCssDetails(value: any) {
    this.isLoading = true;
    if (parseFloat(value) > -1) {
      let data = await this.cssSettings.find((x: any) => { return x.id == value });
      if (data) {
        this.model.displayOnlyCss = data.setting_display_css;
        this.model.lotteryCss = data.setting_lottery_css;
      }
      else {
        this.model.displayOnlyCss = "";
        this.model.lotteryCss = "";
      }
    }
    else {
      this.model.displayOnlyCss = "";
      this.model.lotteryCss = "";
    }
    this.isLoading = false;
  }

  selectFile(event: any, type: any): void {
    if (type == 'second') {
      this.selectedFiles2 = event.target.files;
    } else {
      this.selectedFiles = event.target.files;
    }
  }
}
