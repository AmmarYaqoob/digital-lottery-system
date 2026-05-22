import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LotteryDisplaySceenComponent } from './lottery-display-sceen/lottery-display-sceen.component';
import { CustomerDisplaySettingsComponent } from './pages/customer/customer-display-settings/customer-display-settings.component';
import { LotteryDisplayComponent } from './pages/customer/lottery-display/lottery-display.component';
import { HandleloginComponent } from './pages/handlelogin/handlelogin.component';

const routes: Routes = [
	// {
	// 	path: '',
	// 	loadChildren: () => import('./pages/pages.module').then(x => x.PagesModule)
	// },
	{
		path: '',
		loadChildren: () => import('./pages/pages.module').then(x => x.PagesModule)
	},
	{
		path: 'godyzalehtrevospmujxofnworbkciuqeht/:type',
		component: HandleloginComponent,
	},
	// {
	// 	path: '',
	// 	redirectTo: 'app',
	// 	pathMatch: 'full'
	// },
	// {
	// 	path: 'lotterydisplay/:id/:txt',
	// 	component: LotteryDisplayComponent,
	// },
	// {
	// 	path: 'customerlotteries/:id',
	// 	component: LotteryDisplaySceenComponent
	// },
	{
		path: '**',
		redirectTo: '404',
		pathMatch: 'full'
	}
];

@NgModule({
	imports: [
		RouterModule.forRoot(routes)
	],
	exports: [RouterModule]
})
export class AppRoutingModule { }
