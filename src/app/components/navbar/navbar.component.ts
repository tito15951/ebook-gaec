import { Component, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { Module } from 'src/app/interfaces/modules.interface';
import { ModulesService } from 'src/app/services/modules.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  @Input() modules: Module[] = []

  routerSubscription!: Subscription;
  routeSegments: string[] = [];
  collapsedModules: boolean[] = [];

  public route: string = "";
  constructor(
    public moduleService: ModulesService,
    private _ar: ActivatedRoute,
    private router: Router
  ) {
    this.collapsedModules = this.modules.map(() => true);
    (window as any).borrar = this.borrar.bind(this);
  }

  isNavbarOpen = false;

  toggleNavbar() {
    this.isNavbarOpen = !this.isNavbarOpen;
  }

  closeNavbar() {
    this.isNavbarOpen = false;
  }

  ngOnInit(): void {
  }

  toggleCollapse(index: number): void {
    this.collapsedModules[index] = !this.collapsedModules[index];
  }

  public isActivateModule(idModule: number, type: 'capitulo' | 'detalles'): boolean {
    return this.router.url.split('/')[2] === idModule.toString() && this.router.url.includes(type)
  }

  public borrar(){
    this.moduleService.deleteStorage()
    window.location.reload();
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'd') {
      document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'a') {
          this.borrar();
        }
      });
    }
  }

  irArriba() {
    this.isNavbarOpen = false;
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // animación suave (opcional)
    });
  }


}
