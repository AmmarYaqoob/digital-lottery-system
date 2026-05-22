import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from 'sweetalert2';
import { ApiService } from '../api.service';


@Component({
  selector: 'app-stores',
  templateUrl: './stores.component.html',
  styleUrls: ['./stores.component.scss']
})
export class StoresComponent implements OnInit {
  public isLoading = false;
  userId: any;
  employees = [];
  AUMGridOptions: any;

  constructor(
    private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router) { }

  ngOnInit(): void {
    this.service.addCollpaseOnPageMove();
    let userObj = localStorage.getItem('currentUser');
    let currentUser = userObj != null ? JSON.parse(userObj) : {}
    this.userId = currentUser.id;
    this.clicked = this.clicked.bind(this);
    this.GetStores();
    // Swal.fire(
    //   'Good job!',
    //   'You clicked the button!',
    //   'success'
    // )
  }

  customizeLayers(elements: any) {
    debugger
    console.log(elements)
    let country = this.employees;
  }

  async GetStores() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.getStores(this.userId);
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess) {
        res.Data.forEach((element: any) => {
          element.status = element.status == 1 ? 'Active' : 'Deactivated';
          let options = {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          };
          element.created_at = new Date(element.created_at).toLocaleDateString('en-ZA');
        });
        this.employees = res.Data;
        this.isLoading = false;
      } else {
        console.log(res.Message);
      }
    } catch (e) {
      this.ngxService.stop();
    }
  }

  logEvent(e: any) {
    debugger
    if (e.changes && e.changes.length > 0 && e.changes[0].type == "update") {
      this.Update(e.changes[0])
    } else if (e.changes && e.changes.length > 0 && e.changes[0].type == "remove") {
      this.Delete(e.changes[0])
    }
  }

  async Update(e: any) {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let data = {
        data: e.data,
        key: e.key
      }
      let res: any = await this.service.updateStore(data);
      if (res.status == true) {
        this.isLoading = false;
        this.GetStores();
      } else {
        this.isLoading = false;
        console.log(res.message);
      }
    } catch (e) {
      this.ngxService.stop();
    }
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
          let res: any = await this.service.deleteStore(e.key);
          this.isLoading = false;
          this.ngxService.stop();
          if (res.IsSuccess) {
            Swal.fire(
              'Deleted!',
              'Successfully deleted.',
              'success'
            )
            this.GetStores();
          } else {
            console.log(res.Message);
          }

        }
      })

    } catch (e) {
    }
  }

  clicked(e: any) {
    e.event.preventDefault();
    if (e.event.currentTarget.className.includes('dx-link-edit')) {
      this.router.navigate([`/editstore/${e.row.key}`]);
    } else if (e.event.currentTarget.className.includes('dx-icon-info')) {
      this.router.navigate([`/users/${e.row.key}`]);
    } else if (e.event.currentTarget.className.includes('dx-icon-copy')) {

    } else if (e.event.currentTarget.className.includes('dx-link-delete')) {
      this.Delete(e.row)
    }
    console.log(e);
  }
}
