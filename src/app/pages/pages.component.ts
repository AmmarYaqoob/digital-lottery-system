import {
	Component,
	OnInit
} from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'm-pages',
	templateUrl: './pages.component.html',
})

export class PagesComponent implements OnInit {
	user: any;
	constructor(private router: Router) {}

	ngOnInit(): void {
		let userObj = localStorage.getItem('currentUser');
		this.user = userObj != null ? JSON.parse(userObj) : {};
		if (this.user.user_type == 2) {
			this.router.navigate(['/lottery']);
		}
	}

}
