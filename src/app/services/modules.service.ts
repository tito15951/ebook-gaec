import { Injectable } from '@angular/core';
import { Module, SubModule } from '../interfaces/modules.interface';
import { EncripterService } from './encripter.service';
import { intro } from '../content/intro';
import { modulo1 } from '../content/module1';
import { modulo2 } from '../content/module2';
import { modulo3 } from '../content/module3';
import { modulo4 } from '../content/module4';
import { modulo5 } from '../content/module5';
import { modulo6 } from '../content/module6';
import { modulo7 } from '../content/module7';

interface SavedChildProgress {
  finished?: boolean;
  actualCalification?: number;
  cuestionaryTried?: boolean;
}

interface SavedSubmoduleProgress extends SavedChildProgress {
  id: number;
  childrens?: SavedChildProgress[];
}

interface SavedModuleProgress {
  id: number;
  nombreGuardado?: string | null;
  childrens: SavedSubmoduleProgress[];
}

interface SavedProgress {
  version: 1;
  modules: SavedModuleProgress[];
}

@Injectable({
  providedIn: 'root'
})
export class ModulesService {

  public developerMode: boolean = true;
  private _listChildrens: SubModule[];
  private _initialModules: Module[] = []

  private _constructModules(): Module[]{
    let modules: Module[] = [
      intro,
      modulo1,
      modulo2,
      modulo3,
      modulo4,
      modulo5,
      modulo6,
      modulo7
  ]

  let actualIdSubmodule = 1
  for (let index = 0; index < modules.length; index++) {
    let module = modules[index];
    module.id = index + 1
    if (index + 1 < modules.length)
      module.redirect = '/capitulo/' + (index + 2);
    else
      delete (module as any).redirect;

    for (let indexSubmodule = 0; indexSubmodule < module.childrens.length; indexSubmodule++)
    {
      let submodule = module.childrens[indexSubmodule]
      submodule.id = actualIdSubmodule
      if (indexSubmodule + 1 === module.childrens.length)
        submodule.redirect = '/capitulo/' + (module.id + 1)
      else
        submodule.redirect = '/detalles/' + (actualIdSubmodule + 1)
      actualIdSubmodule = actualIdSubmodule + 1
      if (this.developerMode){
        submodule.finished = true
        submodule.timeFinished = 1;
        submodule.timeLoading = 1;
        submodule.actualCalification = 100;
        if (submodule.childrens != undefined && submodule.childrens.length > 0)
          submodule.childrens.forEach(child => {
            child.finished = true
            child.timeFinished = 1;
            child.timeLoading = 1;
            child.actualCalification = 100;
          });
      }


      if (index + 1 === modules.length && indexSubmodule + 1 === module.childrens.length)
        delete (submodule as any).redirect;
    }

  }

  return modules
  }
  
  private _actualModule!: Module;
  constructor(
    private _encripterService: EncripterService
  ) {
    this._initialModules = this._constructModules()
    this._actualModule = this._initialModules[0]
    const dataFromStorage = this._encripterService.getObject()
    if (dataFromStorage)
      this._restoreProgress(dataFromStorage)
  
    this._listChildrens = []
    this.getActualModules().forEach(element => {
      element.childrens?.forEach(submodule => {
        this._listChildrens.push(submodule)
      })
    });
  }

  public getActualModules(): Module[] {
    return this._initialModules
  }

  public searchModuleByChildrenId(idChildren: number): Module | undefined {
    return this._initialModules.find(module =>
      module.childrens.some(submodule => submodule.id === idChildren)
    )
  }

  public getActualModule(): Module {
    return this._actualModule
  }

  public getModuleById(id: number): Module | undefined {
    return this.getActualModules().find(module => {return module.id == id})
  }

  public getSubmoduleById(id: number): SubModule | undefined {
    return this._listChildrens.find(submodule => {return submodule.id == id})
  }

  public updateStatusSubmodule(id: number, finished: boolean) {
    let subModule = this.getSubmoduleById(id)
    if (subModule)
      {
        subModule.finished = finished
        this._saveProgress()
      }
  }

  public updateSubSubModule(idSubModule: number, index: number, finished: boolean){
    let subModule = this.getSubmoduleById(idSubModule)
    if (subModule && subModule.childrens)
      {

        subModule.childrens[index].finished = finished
        this._saveProgress()
      }
  }

  public updateNameStudentModule(idModule: number, name: string){
    let module = this.getModuleById(idModule)
    if (module)
      {
        module.nombreGuardado = name
        this._saveProgress()
      }
  }

  public updateCalification(id: number, rate: number){
    let subModule = this.getSubmoduleById(id)
    if (subModule)
      {
        subModule.actualCalification = rate
        this._saveProgress()
      }
  }
  public markAsTriedCuestionary(id: number){
    let subModule = this.getSubmoduleById(id)
    if (subModule)
      {
        subModule.cuestionaryTried = true
        this._saveProgress()
      }
  }

  public isFinishedModule(id: number): boolean {
    const module = this.getModuleById(id)
    if (!module)
      return false;
    return module.childrens.every(submodule => submodule.finished)
  }

  private _saveProgress(): void {
    const progress: SavedProgress = {
      version: 1,
      modules: this._initialModules.map(module => ({
        id: module.id,
        nombreGuardado: module.nombreGuardado,
        childrens: module.childrens.map(submodule => ({
          id: submodule.id,
          finished: submodule.finished,
          actualCalification: submodule.actualCalification,
          cuestionaryTried: submodule.cuestionaryTried,
          childrens: submodule.childrens?.map(child => ({
            finished: child.finished,
            actualCalification: child.actualCalification,
            cuestionaryTried: child.cuestionaryTried
          }))
        }))
      }))
    }
    this._encripterService.saveObject(progress)
  }

  /**
   * Restaura únicamente el avance del estudiante. El contenido editorial se
   * conserva siempre desde los archivos TypeScript para que textos, imágenes
   * y videos nuevos aparezcan aunque el usuario ya tenga progreso guardado.
   */
  private _restoreProgress(saved: SavedProgress | Module[]): void {
    const savedModules: SavedModuleProgress[] = Array.isArray(saved)
      ? saved.map(module => ({
          id: module.id,
          nombreGuardado: module.nombreGuardado,
          childrens: module.childrens.map(submodule => ({
            id: submodule.id,
            finished: submodule.finished,
            actualCalification: submodule.actualCalification,
            cuestionaryTried: submodule.cuestionaryTried,
            childrens: submodule.childrens?.map(child => ({
              finished: child.finished,
              actualCalification: child.actualCalification,
              cuestionaryTried: child.cuestionaryTried
            }))
          }))
        }))
      : saved.modules || []

    savedModules.forEach(savedModule => {
      const module = this.getModuleById(savedModule.id)
      if (!module) return

      module.nombreGuardado = savedModule.nombreGuardado
      savedModule.childrens.forEach(savedSubmodule => {
        const submodule = module.childrens.find(item => item.id === savedSubmodule.id)
        if (!submodule) return

        submodule.finished = !!savedSubmodule.finished
        submodule.actualCalification = savedSubmodule.actualCalification
        submodule.cuestionaryTried = savedSubmodule.cuestionaryTried

        savedSubmodule.childrens?.forEach((savedChild, index) => {
          const child = submodule.childrens?.[index]
          if (!child) return
          child.finished = !!savedChild.finished
          child.actualCalification = savedChild.actualCalification
          child.cuestionaryTried = savedChild.cuestionaryTried
        })
      })
    })
  }

  public deleteStorage(){
    this._encripterService.deleteObject()
  }

  public isPreviusModuleFinished(actualModuleId: number): boolean {
    if (actualModuleId === 1)
      return true;
    return this.isFinishedModule(actualModuleId - 1);
  }

  public isPreviusSubmoduleFinished(actualSubmoduleId: number): boolean {
    if (actualSubmoduleId === 1)
      return true;
    const submodule = this.getSubmoduleById(actualSubmoduleId - 1)
    if (!submodule) return false;
    if (submodule.finished) return true;

    if (submodule.questionary || submodule.type === 'questionary') {
      const requiredRate = submodule.rateToPass ?? 100;
      return (submodule.actualCalification ?? 0) >= requiredRate;
    }
    return false;
  }


  public toPastelColor(hex: string): string {
    // 1. Convertir hex a RGB
    hex = hex.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    // 2. Convertir RGB a HSL
    const rNorm = r / 255;
    const gNorm = g / 255;
    const bNorm = b / 255;

    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
        case gNorm: h = (bNorm - rNorm) / d + 2; break;
        case bNorm: h = (rNorm - gNorm) / d + 4; break;
      }
      h /= 6;
    }

    // 3. Ajustar saturación y luminosidad para pastel
    s = Math.min(s * 0.4, 0.6);   // reduce saturación
    l = Math.min(l + 0.3, 0.9);   // aumenta luminosidad

    // 4. Convertir de nuevo a RGB
    let rOut: number, gOut: number, bOut: number;

    if (s === 0) {
      rOut = gOut = bOut = l; // gris
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      rOut = hue2rgb(p, q, h + 1 / 3);
      gOut = hue2rgb(p, q, h);
      bOut = hue2rgb(p, q, h - 1 / 3);
    }

    // 5. Regresar en formato HEX
    const toHex = (x: number) => {
      const hex = Math.round(x * 255).toString(16).padStart(2, '0');
      return hex;
    };

    return `#${toHex(rOut)}${toHex(gOut)}${toHex(bOut)}`;
  }

  public getProgress(){
    return Math.round((this._listChildrens.filter(c => c.finished).length / this._listChildrens.length) * 100)
  }

}
