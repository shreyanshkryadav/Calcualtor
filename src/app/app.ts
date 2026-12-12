import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgIf} from '@angular/common'

@Component({
  imports: [RouterOutlet,NgIf],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Calculator');

  text:string = ""; //2+5

  takeInput(inp:string){
    this.text += inp;  //concatenaation happens here
  }
  evaluateText() {
    if (this.text!="")
    {
      this.text=eval(this.text);
    }
  }

   clearText(){
     this.text="";
  }
}