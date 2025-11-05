import { Request, Response } from "express";
import CreateCourseService from "./CreateCourseService.js";

export function creatCourse(request: Request, response: Response) {
  CreateCourseService.execute({
    name:"NodeJS", 
    duration:10, 
    educator:"Katherine"
  });
  CreateCourseService.execute({
    name:"ReactJS",  
    educator:"Kat"
  });
  
  return response.json({ message: "Curso criado!" });
}