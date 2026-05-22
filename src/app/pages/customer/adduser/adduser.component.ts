import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from 'sweetalert2';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-adduser',
  templateUrl: './adduser.component.html',
  styleUrls: ['./adduser.component.scss']
})
export class AdduserComponent implements OnInit {
  public isLoading = false;
  public model: any = {};
  user: any;
  userId: any = '';
  storeAgents = [{ name: 'Select Agent', id: 0 }, { name: 'Agent 1', id: 1 }, { name: 'Agent 2', id: 2 }];
  lotteryresults = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  lotteryorders = [{ text: 'Select Order', value: -1 }, { text: 'Ascending', value: 1 }, { text: 'Descending', value: 2 }];
  displaypaperworks = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  displayscanning = [{ text: 'Select Option', value: -1 }, { text: 'Yes', value: 1 }, { text: 'No', value: 0 }];
  screenorientations = [{ text: 'Select Orientation', value: -1 }, { text: 'Landscape', value: 1 }, { text: 'Portrait', value: 2 }];
  screenorientationstype: any = [];

  countries: any = [];
  states = [];
  counties = [];
  zipCodes: any = [];
  cities = [];
  lotterOrders = [];
  cssSettings: any = [];
  storeId: any;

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
    this.userId = this.actRoute.snapshot.params['id'];

    this.isLoading = true;
    this.storeId = localStorage.getItem('storeID');
    if (this.storeId) {
      this.user.store_id = this.storeId;
    }
    if (this.userId) {
      this.ngxService.start();
      this.FindOne(this.userId)
    }
  }

  async Submit(f: any) {
    try {
      if (f && f.valid) {
        this.ngxService.start();
        this.isLoading = true;
        this.model.store_id = this.user.store_id;
        if (!this.userId) {
          let res: any = await this.service.addUser(this.model);
          this.ngxService.stop();
          this.isLoading = false;
          if (res.IsSuccess) {
            Swal.fire({
              title: 'Success',
              text: res.Message,
              icon: 'success',
            }).then(async (result) => {
              this.router.navigate([`/users`]);
            })
          } else {
            console.log(res.message);
          }
        } else {
          let res: any = await this.service.updateUser(this.model);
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
      }
    } catch (e) {
      this.ngxService.stop();
      this.isLoading = false;
    }
  }

  async FindOne(id: any) {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.findOne(id);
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
}
