
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { FormsModule } from '@angular/forms';
import { PagesComponent } from './pages.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { ErrorComponent } from './snippets/error/error.component';
import { AsideComponent } from '../layout/aside/aside.component';
import { FooterComponent } from '../layout/footer/footer.component';
import { HeaderComponent } from '../layout/header/header.component';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
import { StoresComponent } from './stores/stores.component';
// import { JwtInterceptor, ErrorInterceptor } from '../helpers';
// import { LayoutModule } from '../layout/layout.module';
import { DxDataGridModule, DxTemplateModule } from 'devextreme-angular';
import { AddStoresComponent } from './add-stores/add-stores.component';
import { SettingsComponent } from './settings/settings.component';
import { AddCssSettingComponent } from './add-css-setting/add-css-setting.component';
import { AddLotteryComponent } from './add-lottery/add-lottery.component';
import { LotteriesComponent } from './lotteries/lotteries.component';
import { CustomerDisplaySettingsComponent } from './customer/customer-display-settings/customer-display-settings.component';
import { AdduserComponent } from './customer/adduser/adduser.component';
import { UsersComponent } from './customer/users/users.component';
import { LotteryDisplaySceenComponent } from '../lottery-display-sceen/lottery-display-sceen.component';
import { LotteryDisplayComponent } from './customer/lottery-display/lottery-display.component';
import { ListUsersComponent } from './list-users/list-users.component';
import { environment } from 'src/environments/environment';

import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
import { HandleloginComponent } from './handlelogin/handlelogin.component';
import { LotteryDisplaySettingComponent } from './lottery-display-setting/lottery-display-setting.component';
const config: SocketIoConfig = { url: environment.server, options: {} };
@NgModule({
  declarations: [
    PagesComponent,
    HomeComponent,
    LoginComponent,
    ErrorComponent,
    HeaderComponent,
    FooterComponent,
    AsideComponent,
    StoresComponent,
    AddStoresComponent,
    SettingsComponent,
    AddCssSettingComponent,
    AddLotteryComponent,
    LotteriesComponent,
    CustomerDisplaySettingsComponent,
    AdduserComponent,
    UsersComponent,
    LotteryDisplaySceenComponent,
    LotteryDisplayComponent,
    ListUsersComponent,
    HandleloginComponent,
    LotteryDisplaySettingComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    PagesRoutingModule,
    NgxUiLoaderModule,
    DxDataGridModule,
    DxTemplateModule
  ],
  // providers: [
  // 	{ provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
  // 	{ provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
  // ],
})
export class PagesModule {
}
