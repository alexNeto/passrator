import {Component, inject, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {SeoService} from '../services/seo/seo.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.update({
      title: 'Passrator',
      description: 'A webapp with tools and utilities for quick uses.'
    });
  }
}
