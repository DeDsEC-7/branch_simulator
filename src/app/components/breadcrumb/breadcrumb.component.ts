import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHome } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterLink,FontAwesomeModule],
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.css']
})
export class BreadcrumbComponent implements OnInit {
  breadcrumbs: Array<{ label: string; url: string }> = [];
  faHome = faHome;
  constructor(private router: Router, private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    // Update breadcrumbs on navigation end
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.breadcrumbs = this.createBreadcrumbs(this.activatedRoute.root);
      });
  }

  private createBreadcrumbs(
    route: ActivatedRoute,
    url: string = ''
  ): Array<{ label: string; url: string }> {
    let breadcrumbs: Array<{ label: string; url: string }> = [];

    const children: ActivatedRoute[] = route.children;

    for (const child of children) {
      const routeURL = child.snapshot.url.map(seg => seg.path).join('/');
      const breadcrumbLabel = child.snapshot.data['breadcrumb'] || routeURL;

      if (routeURL) {
        url += `/${routeURL}`;
        breadcrumbs.push({ label: breadcrumbLabel, url: url });
      }

      // Recursively add children breadcrumbs
      breadcrumbs = breadcrumbs.concat(this.createBreadcrumbs(child, url));
    }

    return breadcrumbs;
  }
}
