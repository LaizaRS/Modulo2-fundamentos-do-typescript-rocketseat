interface Course {
    name: string;
    duration?: number;
    educator: string;
}
declare class CreateCourseService {
    static execute({ name, duration, educator }: Course): void;
}
export default CreateCourseService;
//# sourceMappingURL=CreateCourseService.d.ts.map