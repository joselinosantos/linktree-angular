import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-rounded-image',
  templateUrl: './rounded-image.component.html',
  styleUrls: ['./rounded-image.component.css']
})
export class RoundedImageComponent implements OnInit {
  @Input() src: string = '';
  @Input() alt: string = '';

  constructor() { }

  ngOnInit(): void {
  }

}
