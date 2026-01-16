import { Application, Request, Response } from 'express';
import UsersCtrl from '../controllers/user';
import DepartmentsCtrl from '../controllers/department'
export class TestRoutes {
    private user_controller: UsersCtrl = new UsersCtrl();
    private department_controller: DepartmentsCtrl = new DepartmentsCtrl()

    public route(app: Application) {
        app.post('/user', (req: Request, res: Response) => {
            this.user_controller.insert(req, res);
        });
        app.post('/createUser', (req: Request, res: Response) => {
            this.user_controller.createUser(req, res);
        });
        app.post('/login', (req: Request, res: Response) => {   
            this.user_controller.login(req, res);
        });
        app.get('/user/:id', (req: Request, res: Response) => {
            this.user_controller.get(req, res);
        });
        app.get('/getAllUser', (req: Request, res: Response) => {
            this.user_controller.getAll(req, res);
        });


        app.post('/department', (req: Request, res: Response) => {
            this.department_controller.insert(req, res)
        })

        app.get('/department/:id', (req: Request, res: Response) => {
            this.department_controller.get(req, res)
        })

        app.put('/department/:id', (req: Request, res: Response) => {
            this.department_controller.updatefromParam(req, res)
        })

        app.delete('/department/:id', (req: Request, res: Response) => {
            this.department_controller.delete(req, res)
        })

        app.get('/getAllDepartment', (req: Request, res: Response) => {
            this.department_controller.getAll(req, res)
        })



    }


}
