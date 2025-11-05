//name - string
// duration - number
// educator - string1
class CreateCourseService {
    // estruturado segue a ordem certa
    // static execute(variavel: Course) {
    // console.log(variavel.name, variavel.duration, variavel.educator)
    //desestruturado pra poder colocar em qualquer ordem
    static execute({ name, duration = 8, educator }) {
        console.log(name, duration, educator);
    }
}
export default CreateCourseService;
//# sourceMappingURL=CreateCourseService.js.map