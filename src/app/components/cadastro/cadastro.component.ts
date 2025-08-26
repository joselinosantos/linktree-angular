import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Link } from 'src/app/interfaces/link';
import { LinkService } from 'src/app/service/link-service.service';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent implements OnInit {
  links: Array<Object> = [];

  constructor(private linkService: LinkService) { }

  ngOnInit(): void {
    this.links = this.linkService.getListaLinks();
  }

  cadastrarLink(nome: string, url: string) {
    this.linkService.criarLink(nome, url);
  }

}
