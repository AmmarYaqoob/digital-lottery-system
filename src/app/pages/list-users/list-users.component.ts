import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from 'sweetalert2';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-users',
  templateUrl: './list-users.component.html',
  styleUrls: ['./list-users.component.scss']
})
export class ListUsersComponent implements OnInit {
  public isLoading = false;
  userId: any;
  employees = [];
  AUMGridOptions: any;
  user: any = {}
  storeId: any;

  constructor(
    private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router,
    private actRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.service.addCollpaseOnPageMove();
    let userObj = localStorage.getItem('currentUser');
    this.user = userObj != null ? JSON.parse(userObj) : {}
    this.userId = this.user.id;
    this.clicked = this.clicked.bind(this);
    this.storeId = this.actRoute.snapshot.params['id'];
    if (this.storeId) {
      this.user.store_id = this.storeId;
      localStorage.setItem('storeID', this.storeId);
    } else if (localStorage.getItem('storeID')) {
      this.user.store_id = localStorage.getItem('storeID');
    }
    this.getAllUsers();
  }

  customizeLayers(elements: any) {
    debugger
    // console.log(elements)
    let country = this.employees;
  }

  async getAllUsers() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      let res: any = await this.service.getAllUsers(this.user.store_id);
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess) {
        res.Data.forEach((element: any) => {
          element.status = element.status == 1 ? 'Active' : 'Deactivated';
          element.user_type_text = element.user_type == 2 ? 'Manager' : 'User';
          element.created_at = new Date(element.created_at).toLocaleDateString('en-ZA');
        });
        this.employees = res.Data;
        if (this.user.user_type == 1) {
          this.employees = this.employees.filter((x: any) => {
            return x.user_type != 1;
          })
        } else if (this.user.user_type == 2) {
          this.employees = this.employees.filter((x: any) => {
            return x.user_type == 3;
          })
        }
        this.isLoading = false;
      } else {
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
        this.getAllUsers();
      } else {
        this.isLoading = false;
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
          let res: any = await this.service.deleteUser(e.data.id);
          this.isLoading = false;
          this.ngxService.stop();
          if (res.IsSuccess) {
            Swal.fire(
              'Deleted!',
              'Successfully deleted.',
              'success'
            )
            this.getAllUsers();
          }

        }
      })

    } catch (e) {
    }
  }

  clicked(e: any) {
    e.event.preventDefault();
    if (e.event.currentTarget.className.includes('dx-link-edit')) {
      this.router.navigate([`/edituser/${e.row.data.id}`]);
    } else if (e.event.currentTarget.className.includes('dx-icon-copy')) {

    } else if (e.event.currentTarget.className.includes('dx-link-delete')) {
      this.Delete(e.row)
    }
  }
}
