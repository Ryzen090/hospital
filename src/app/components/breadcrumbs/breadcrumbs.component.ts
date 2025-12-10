import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router, ActivatedRoute, NavigationEnd, RouterModule, ActivatedRouteSnapshot } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { filter } from 'rxjs';

interface Breadcrumb {
  label: string;
  url: string;
  skipBreadcrumb: boolean;
}

@Component({
  selector: 'app-breadcrumbs',
  templateUrl: './breadcrumbs.component.html',
  styleUrl: './breadcrumbs.component.scss',
  imports: [RouterModule, MatIconModule, TranslateModule],
})
export class BreadcrumbsComponent {
  breadcrumbs: Breadcrumb[] = [];
  rootTitle = signal<string | null>(null);

  constructor(private router: Router, private route: ActivatedRoute) {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => {
      this.rootTitle.set(route.snapshot.firstChild?.data['breadcrumb'] || null);
      this.breadcrumbs = this.buildBreadcrumbs(this.route.root, '', []);
    });
  }

  private buildBreadcrumbs(route: ActivatedRoute, parentUrl: string, breadcrumbs: Breadcrumb[] = []): Breadcrumb[] {
    if (route.routeConfig && route.routeConfig.path && route.routeConfig.data) {
      const path = route.routeConfig.path;
      const skipBreadcrumb = route.routeConfig.data['skipBreadcrumb'];

      if (!skipBreadcrumb) {
        const title = route.routeConfig.data['breadcrumb'] || path;
        const nextUrl = `${parentUrl}/${path}`;
        breadcrumbs.push({ label: title, url: nextUrl, skipBreadcrumb });
        parentUrl = nextUrl;
      }
    }

    if (route.firstChild) {
      return this.buildBreadcrumbs(route.firstChild, parentUrl, breadcrumbs);
    }
    return breadcrumbs;
  }
}
