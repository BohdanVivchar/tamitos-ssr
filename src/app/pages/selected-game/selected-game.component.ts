import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'ta2-selected-game',
  imports: [],
  templateUrl: './selected-game.component.html',
  styleUrl: './selected-game.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class SelectedGameComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);
  private router = inject(Router);
  gameName = '';

  ngOnInit() {
    this.gameName = this.route.snapshot.paramMap.get('name') || '';
  }

  get gameUrl(): SafeResourceUrl {
    if (!this.gameName) return '';
    const url = `/games/${this.gameName.toLowerCase()}/index.html`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  goBack() {
    this.router.navigate(['/fun-and-games']);
  }
}
