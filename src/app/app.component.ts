import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'DemoApp';
  public socketStatus = false;
  constructor() {
    //this.checkStatus();
  }

  checkStatus() {
    // this.socket.on("connect", () => {
    //   console.log("connected");
    //   this.socketStatus = true;
    // });
    // this.socket.on("disconnect", () => {
    //   console.log("disconnect");
    //   this.socketStatus = false;
    // });
  }
}
