import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from 'sweetalert2';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-lotteries',
  templateUrl: './lotteries.component.html',
  styleUrls: ['./lotteries.component.scss']
})
export class LotteriesComponent implements OnInit {

  lotteries = [];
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
    this.GetLotteries();
  }

  clicked(e: any) {
    e.event.preventDefault();
    if (e.event.currentTarget.className.includes('dx-icon-edit')) {
      this.router.navigate([`/editlottery/${e.row.key}`]);
    } else if (e.event.currentTarget.className.includes('dx-link-delete')) {
      this.Delete(e.row)
    }

    console.log(e);
  }

  Delete(e: any) {
    try {
      Swal.fire({
        title: 'Are you sure?',
        text: "You want to delete this",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
      }).then(async (result) => {
        if (result.isConfirmed) {
          this.ngxService.start();
          this.isLoading = true;
          let res: any = await this.service.deleteLottery(e.key);
          this.isLoading = false;
          this.ngxService.stop();
          if (res.IsSuccess) {
            Swal.fire(
              'Deleted!',
              res.Message,
              'success'
            )
            this.GetLotteries();
          } else {
            console.log(res.Message);
          }

        }
      })

    } catch (e) {
    }
  }

  async GetLotteries() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.getAllLotteries();
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess) {
        this.lotteries = res.Data;
        this.isLoading = false;
      } else {
        console.log(res.Message);
      }
    } catch (e) {
      this.ngxService.stop();
    }
  }

}
