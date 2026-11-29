import {Component, inject, OnInit} from '@angular/core';
import {SeoService} from '../../services/seo/seo.service';
import {OptionsComponent} from '../options/options.component';
import {PassDisplayComponent} from '../pass-display/pass-display.component';

@Component({
  selector: 'app-pass-view',
  imports: [OptionsComponent, PassDisplayComponent],
  templateUrl: './pass-view.component.html'
})
export class PassViewComponent implements OnInit {

  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.update({
      title: 'Passrator - Generate strong passwords',
      description: 'A tool to generate strong passwords'
    });
  }
}
