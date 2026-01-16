import { Application, Request, Response } from 'express';
import UsersCtrl from '../controllers/user';
export class TestRoutes {
    private user_controller: UsersCtrl = new UsersCtrl();

    public route(app: Application) {
        app.post('/user', (req: Request, res: Response) => {
            this.user_controller.insert(req, res);
        });
        app.post('/createUser', (req: Request, res: Response) => {
            this.user_controller.createUser(req, res);
        });
        app.post('/login', (req: Request, res: Response) => {
            console.log(req.body);
            this.user_controller.login(req, res);
        });
        app.get('/user/:id', (req: Request, res: Response) => {
            this.user_controller.get(req, res);
        });
        app.get('/getAllUser', (req: Request, res: Response) => {
            this.user_controller.getAll(req, res);
        });
    }
}
