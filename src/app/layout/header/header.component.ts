import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/pages/api.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  sideBarOpen = false;
  open = false;
  user: any;
  constructor(private router: Router,
    private service: ApiService) { }

  ngOnInit(): void {
    this.user = JSON.parse(localStorage.getItem('currentUser') || '');
    this.service.addCollpaseOnPageMove();
  }

  toggleSideBar() {
    this.sideBarOpen = !this.sideBarOpen;
    let id = document.getElementsByTagName("body")[0];
    if (!id?.classList.contains("sidebar-collapse")) {
      id?.classList.add("sidebar-collapse")
    } else {
      id?.classList.remove("sidebar-collapse")
    }

  }

  operDropdown() {
    this.open = !this.open;
    let id = document.getElementById("dropdownMenuButton");
    if (this.open) {
      id?.classList.add("show")
      id?.children[1].classList.add("show")
    } else {
      id?.classList.remove("show")
      id?.children[1].classList.remove("show")
    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/auth/login']);
  }
}
