
//name - string
// duration - number
// educator - string1

interface Course {
name: string;
 duration?:number;
  educator: string;
}

class CreateCourseService {
// estruturado segue a ordem certa
// static execute(variavel: Course) {
// console.log(variavel.name, variavel.duration, variavel.educator)

//desestruturado pra poder colocar em qualquer ordem
  static execute({ name, duration = 8, educator}: Course) {
    console.log(name, duration, educator)
  }
}

export default CreateCourseService