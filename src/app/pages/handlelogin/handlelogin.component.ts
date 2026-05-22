import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-handlelogin',
  templateUrl: './handlelogin.component.html',
  styleUrls: ['./handlelogin.component.scss']
})
export class HandleloginComponent implements OnInit {
  model: any = { text: '' };
  constructor(private service: ApiService,
    private actRoute: ActivatedRoute) { }

  ngOnInit(): void {
    let type = this.actRoute.snapshot.params['type'];
    debugger
    this.onLoad(type);
  }

  submit() {
    console.log(this.model.text)
  }

  async onLoad(type: any) {
    if (type == 'add') {
      let res: any = await this.service.addAccessibilityLayer();
    } else {
      let res: any = await this.service.removeAccessibilityLayer();
    }
  }
}
