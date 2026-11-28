import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Question, SubModule } from 'src/app/interfaces/modules.interface';
import { ModulesService } from 'src/app/services/modules.service';

interface Validation{
  type: 'UnicaRespuesta' | 'MultipleRespuesta' | 'Rellenar' | 'Drag' | 'VerdaderoFalso';
  correct: any;
  selected: any;
}

@Component({
  selector: 'app-questionary-visualizer',
  templateUrl: './questionary-visualizer.component.html',
  styleUrls: ['./questionary-visualizer.component.scss']
})

export class QuestionaryVisualizerComponent implements OnInit {
  public validator: Validation[] = []; 
  public subModule: SubModule;

  public selectedQuestion!: Question;
  public indexQuestion: number = 0;

  public answersSelected: string[] = []

  public correctAnswers: string[] = []

  public textQuestionComplete: string[] = [];

  public answerReady: boolean | null = null;
  public correctAnswer: boolean | null = null;

  @Output() onFinishQuestionary: EventEmitter<any[]> = new EventEmitter<any[]>()
  constructor(
    public _moduleService: ModulesService,
    public dialogRef: MatDialogRef<QuestionaryVisualizerComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SubModule
  ) {
    this.subModule = data
    if (data?.questionary)
      data?.questionary.forEach(element => {
        this.validator.push({
          type: element.type,
          correct: element.corrects || element.validOptions,
          selected: element.type === 'MultipleRespuesta' ? [] : element.type === 'VerdaderoFalso' ?  Array(element.answers?.length).fill('false') : '',
        })
      });
    if (data?.questionary){
      this.selectedQuestion = data?.questionary[0]
    }
  }

  public closeModal(): void {
    this.dialogRef.close();
  }

  onEvaluated(ev: any) {
    if (this.answerReady) return;
    this.validator[this.indexQuestion].selected = ev.correct
  }

  public selectTrueFalse(answer: number, selected: Event){
    if (this.answerReady) return;
    this.validator[this.indexQuestion].selected[answer] = String((selected.target as HTMLInputElement).checked)
  }

  ngOnInit(): void {
    this.setQuestionData();
  }

  public selectAnswer(answer: string){
    if (this.answerReady) return;
    this.validator[this.indexQuestion].selected = answer;
    this.answersSelected.splice(this.indexQuestion, 1, answer)
  }

  public selectMultipleAnswer(answer: string){
    if (this.answerReady) return;
    let actualAnswer = this.validator[this.indexQuestion].selected;
    if (actualAnswer.includes(answer))
      actualAnswer.splice(actualAnswer.indexOf(answer), 1)
    else
      actualAnswer.push(answer)
    this.validator[this.indexQuestion].selected = actualAnswer.sort()
  }

  public getMaxLengthQuestionary(): number {
    return this.subModule?.questionary ? this.subModule?.questionary.length - 1 : 0
  }

  public setQuestionData(){
    if (this.selectedQuestion.type === 'Rellenar')
    {
      let parts = this.selectedQuestion.textToComplete?.split('_')
      if (!parts) return;
      this.textQuestionComplete = [parts[0], parts[1]]
    }
  }
  public nextQuestion(){
    this.indexQuestion += 1
    if (this.subModule?.questionary)
      this.selectedQuestion = this.subModule?.questionary[this.indexQuestion]
    this.setQuestionData();
    this.answerReady = null;
    this.correctAnswer = null;
  }

  public previusQuestion(){
    this.indexQuestion -= 1
    if (this.subModule?.questionary)
      this.selectedQuestion = this.subModule?.questionary[this.indexQuestion]
    this.setQuestionData();
  }

  private listasIguales(lista1: string[], lista2: string[]): boolean {
    if (lista1.length !== lista2.length) return false;

    return lista1.every((valor, index) => valor === lista2[index]);
  }

  private listasIgualesSinOrden(lista1: string[], lista2: string[]): boolean {
    if (lista1.length !== lista2.length) return false;
    const first = [...lista1].sort();
    const second = [...lista2].sort();
    return first.every((value, index) => value === second[index]);
  }

  private respuestaRellenarCorrecta(question: Validation): boolean {
    const selected = String(question.selected ?? '').trim().toLocaleLowerCase();
    if (!selected) return false;

    const validAnswers = Array.isArray(question.correct)
      ? question.correct
      : [question.correct];
    return validAnswers.some(answer =>
      String(answer ?? '').trim().toLocaleLowerCase() === selected
    );
  }

  public repeatQuestion(){
    this.answerReady = null;
    this.correctAnswer = null;
    this.answersSelected = []
    if (this.validator[this.indexQuestion].type === 'MultipleRespuesta')
      this.validator[this.indexQuestion].selected = []
    else if (this.validator[this.indexQuestion].type === 'VerdaderoFalso')
      this.validator[this.indexQuestion].selected = Array(this.validator[this.indexQuestion].selected?.length).fill('false')
    else
      this.validator[this.indexQuestion].selected = ''

  }

  public checkAnswer(){
    let question = this.validator[this.indexQuestion]
    if (
      (question.type === 'UnicaRespuesta' && question.correct === question.selected) ||
      (question.type === 'Rellenar' && this.respuestaRellenarCorrecta(question)) ||
      (question.type === 'MultipleRespuesta' && this.listasIgualesSinOrden(question.correct, question.selected)) ||
      (question.type === 'VerdaderoFalso' && this.listasIguales(question.correct, question.selected)) ||
      (question.type === 'Drag' && question.selected)
    )
    {
      this.answerReady = true
      this.correctAnswer = true
    }
    else
    {
      this.correctAnswer = false
      this.answerReady = true
    }
  }

  public checkAnswers(){
    let corrects = 0;
    this.validator.forEach(v => {
      if (
        (v.type === 'UnicaRespuesta' && v.correct === v.selected) ||
        (v.type === 'Rellenar' && this.respuestaRellenarCorrecta(v)) ||
        (v.type === 'MultipleRespuesta' && this.listasIgualesSinOrden(v.correct, v.selected)) ||
        (v.type === 'VerdaderoFalso' && this.listasIguales(v.correct, v.selected)) ||
        (v.type === 'Drag' && v.selected)
      )
        corrects += 1
    })
    this.subModule.actualCalification = corrects * 100 / this.validator.length;
    this.onFinishQuestionary.emit([
      this.subModule.actualCalification >= (this.subModule?.rateToPass || 100),
      this.subModule.actualCalification
    ])
    this.closeModal()
  }

  public finishQuestionary(){
    if (!this._moduleService.developerMode) return;
    this.subModule.actualCalification = 100;
    this.onFinishQuestionary.emit([
      this.subModule.actualCalification >= (this.subModule?.rateToPass || 100),
      this.subModule.actualCalification
    ])
    this.closeModal()

  }

}
