import { Link } from 'src/app/interfaces/link';
import { LinkService } from './../../service/link-service.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css']
})
export class ListaComponent implements OnInit {
  listaLinks?: Array<Link> = [];

  constructor(private linkService: LinkService) { }

  ngOnInit(): void {
    this.listaLinks = this.linkService.getListaLinks();
  }

  listarLinks() {
    this.listaLinks;
  }

}
