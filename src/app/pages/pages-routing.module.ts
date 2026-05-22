import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../guards';
import { AddCssSettingComponent } from './add-css-setting/add-css-setting.component';
import { AddStoresComponent } from './add-stores/add-stores.component';
import { LoginComponent } from './auth/login/login.component';
import { HomeComponent } from './home/home.component';
import { PagesComponent } from './pages.component';
import { SettingsComponent } from './settings/settings.component';
import { ErrorComponent } from './snippets/error/error.component';
import { StoresComponent } from './stores/stores.component';
import { LotteriesComponent } from './lotteries/lotteries.component';
import { AddLotteryComponent } from './add-lottery/add-lottery.component';
import { CustomerDisplaySettingsComponent } from './customer/customer-display-settings/customer-display-settings.component';
import { LotteryDisplaySceenComponent } from '../lottery-display-sceen/lottery-display-sceen.component';
import { LotteryDisplayComponent } from './customer/lottery-display/lottery-display.component';
import { AdduserComponent } from './customer/adduser/adduser.component';
import { ListUsersComponent } from './list-users/list-users.component';
import { LotteryDisplaySettingComponent } from './lottery-display-setting/lottery-display-setting.component';


// import { AuthGuard } from '../guards';

const routes: Routes = [
  {
    path: '',
    component: PagesComponent,
    // Remove comment to enable login
    // canActivate: [NgxPermissionsGuard],
    canActivate: [AuthGuard],
    // data: {
    // 	permissions: {
    // 		only: ['ADMIN', 'USER'],
    // 		except: ['GUEST'],
    // 		redirectTo: '/login'
    // 	}
    // },
    children: [
      // {
      //   path: '',
      //   component: HomeComponent,
      // }, {
      //   path: 'dashboard',
      //   component: HomeComponent,
      // },
      {
        path: '',
        component: StoresComponent,
      },
      {
        path: 'stores',
        component: StoresComponent,
      },
      {
        path: 'addstore',
        component: AddStoresComponent,
      },
      {
        path: 'editstore/:id',
        component: AddStoresComponent,
      },
      {
        path: 'setting_master',
        component: SettingsComponent,
      },
      {
        path: 'addsetting_master',
        component: AddCssSettingComponent,
      },
      {
        path: 'editsetting_master/:id',
        component: AddCssSettingComponent,
      },
      {
        path: 'lotteries',
        component: LotteriesComponent,
      },
      {
        path: 'addlottery',
        component: AddLotteryComponent,
      },
      {
        path: 'editlottery/:id',
        component: AddLotteryComponent,
      },
      {
        path: 'lottery',
        component: CustomerDisplaySettingsComponent,
      }, {
        path: 'customerlotteries/:id',
        component: CustomerDisplaySettingsComponent
      },
      {
        path: 'lotterydisplay',
        component: LotteryDisplayComponent,
      },
      {
        // This page is for the store page
        path: 'users/:id',
        component: ListUsersComponent,
      },
      {
        path: 'users',
        component: ListUsersComponent,
      },
      {
        path: 'adduser/:storeID',
        component: AdduserComponent,
      },
      {
        path: 'adduser',
        component: AdduserComponent,
      },
      {
        path: 'edituser/:id',
        component: AdduserComponent,
      },
      {
        path: 'lotterydisplaysetting',
        component: LotteryDisplaySettingComponent,
      },
    ]
  },
  // { path: '', redirectTo: '/dashboard' },
  {
    path: 'auth/login',
    component: LoginComponent,
  },
  {
    path: 'lotterydisplay/:id',
    component: LotteryDisplayComponent,
  },
  {
    path: '404',
    component: ErrorComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule {
}
