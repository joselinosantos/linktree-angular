import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  imagem: string = 'https://avatars.githubusercontent.com/u/18500046?v=4'
  nome: string = 'Joselino Santos'
  titulos: string = '👨‍💻 Web Developer | Data Analyst'
  email: string = 'joselinosantosti@gmail.com'

  constructor() { }

  ngOnInit(): void {
  }

}
