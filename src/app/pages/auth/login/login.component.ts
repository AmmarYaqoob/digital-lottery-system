import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ApiService } from '../../api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  public model: any = { email: '', password: '' };
  public isLoading = false;
  showError = false;
  errorText = "";

  constructor(
    private ngxService: NgxUiLoaderService,
    private service: ApiService,
    private router: Router) {
    let body: any = document.getElementsByTagName('body');
    body[0].classList.add('login-page-bg');
  }

  ngOnDestroy() {
    let body: any = document.getElementsByTagName('body');
    body[0].classList.remove('login-page-bg');
  }

  ngOnInit(): void {
  }

  async submit() {
    try {
      this.ngxService.start();
      this.isLoading = true;
      // if (this.f) {
      let res: any = await this.service.login(this.model);
      this.isLoading = false;
      this.ngxService.stop();
      if (res.IsSuccess == true) {
        localStorage.setItem('currentUser', JSON.stringify(res.Data));
        if (res.Data.id != 1) {
          this.router.navigate(['/lottery']);
        } else {
          this.router.navigate(['/stores']);
        }
      } else {
        this.showError = true;
        this.errorText = res.Message;
      }
      // this.cdr.detectChanges();
      // }
    } catch (e) {
      this.isLoading = false;
      Swal.fire(
        'Error',
        'Something went wrong with our server. Please tryagain later.',
        'error'
      )
      this.ngxService.stop();
    }
  }
}
