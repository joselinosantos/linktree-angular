import { Injectable } from '@angular/core';
import { Link } from '../interfaces/link';

@Injectable({
  providedIn: 'root',
})
export class LinkService {
  listaLinks: Link[] = [];

  constructor() {
    this.listaLinks = JSON.parse(localStorage.getItem('links') || '[]');
  }

  getListaLinks(): Link[] {
    return this.listaLinks;
  }

  criarLink(nome: string, url: string) {
    const id = this.listaLinks.length + 1;

    let item: Link = {
      id: id,
      nome: nome,
      url: url,
    };
    return item;
  }

}
