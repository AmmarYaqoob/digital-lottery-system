import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
    role: any;
    constructor(private router: Router) { }

    canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        this.role = next.data.role == "superAdmin" ? 1 : next.data.role == "Admin" ? 2 : next.data.role == "CompanyAdmin" ? 3 :
            next.data.role == "customer" ? 4 : next.data.role == "customerUser" ? 5 : null;
        if (next.data.role.length > 0 && next.data.role.length <= 4) {
            if (next.data.role.find(x => x == 'Admin') == "Admin") {
                this.role = this.role + "," + 2;
            }
            if (next.data.role.find(x => x == 'CompanyAdmin') == "CompanyAdmin") {
                this.role = this.role + "," + 3;
            }
            if (next.data.role.find(x => x == 'customer') == "customer") {
                this.role = this.role + "," + 4;
            }
            if (next.data.role.find(x => x == 'superAdmin') == "superAdmin") {
                this.role = this.role + "," + 1;
            }
        }
        console.log(next.data.role);
        this.role = this.role == null ? null : this.role.toString().split(',');
        if (user) {
            // logged in so return true
            for (var i = 0; i < this.role.length; i++) {
                if (user.RoleCode == this.role[i] || user.RoleCode == 5) {
                    return true;
                }
            }
        }
        console.log(user);
        // not logged in so redirect to login page with the return url
        this.router.navigate(['/404']);//, { queryParams: { returnUrl: state.url }};
        return false;
    }
}