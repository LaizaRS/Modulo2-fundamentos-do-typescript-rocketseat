import CreateCourseService from "./CreateCourseService.js";
export function creatCourse(request, response) {
    CreateCourseService.execute({
        name: "NodeJS",
        duration: 10,
        educator: "Katherine"
    });
    CreateCourseService.execute({
        name: "ReactJS",
        educator: "Kat"
    });
    return response.json({ message: "Curso criado!" });
}
//# sourceMappingURL=routes.js.map