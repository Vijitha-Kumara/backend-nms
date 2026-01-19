import { Application, Request, Response } from 'express';
import UsersCtrl from '../controllers/user';
import DepartmentsCtrl from '../controllers/department'
import AccessTypesCtrl from '../controllers/access_type'
import ServersCtrl from '../controllers/server'
import StaticRulesCtrl from '../controllers/static_rules'
import AccessRequestsCtrl from '../controllers/access_request'
export class TestRoutes {
    private user_controller: UsersCtrl = new UsersCtrl();
    private department_controller: DepartmentsCtrl = new DepartmentsCtrl()
    private access_type_controller: AccessTypesCtrl = new AccessTypesCtrl()
    private server_controller: ServersCtrl = new ServersCtrl()
    private static_rules_controller: StaticRulesCtrl = new StaticRulesCtrl()
    private access_request_controller: AccessRequestsCtrl = new AccessRequestsCtrl()

    public route(app: Application) {
        // User APIs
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

        app.put('/user/:id', (req: Request, res: Response) => {
            this.user_controller.updatefromParam(req, res)
        })

        app.get('/getAllUser', (req: Request, res: Response) => {
            this.user_controller.getAll(req, res);
        });

        // Department APIs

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

         app.get('/departmentNames', (req: Request, res: Response) => {
            this.department_controller.listNames(req, res)
        })
     
        // Access Type APIs
        app.post('/accessType', (req: Request, res: Response) => {
            this.access_type_controller.insert(req, res)
        })

        app.get('/accessType/:id', (req: Request, res: Response) => {
            this.access_type_controller.get(req, res)
        })

        app.put('/accessType/:id', (req: Request, res: Response) => {
            this.access_type_controller.updatefromParam(req, res)
        })

        app.delete('/accessType/:id', (req: Request, res: Response) => {
            this.access_type_controller.delete(req, res)
        })

        app.get('/getAllAccessType', (req: Request, res: Response) => {
            this.access_type_controller.getAll(req, res)
        })

        app.get('/accessTypes', (req: Request, res: Response) => {
            this.access_type_controller.accessTypes(req, res)
        })


        // Server APIs
        app.post('/server', (req: Request, res: Response) => {
            this.server_controller.insert(req, res)
        })

        app.get('/server/:id', (req: Request, res: Response) => {
            this.server_controller.get(req, res)
        })

        app.put('/server/:id', (req: Request, res: Response) => {
            this.server_controller.updatefromParam(req, res)
        })

        app.delete('/server/:id', (req: Request, res: Response) => {
            this.server_controller.delete(req, res)
        })

        app.get('/getAllServer', (req: Request, res: Response) => {
            this.server_controller.getAll(req, res)
        })

        // Static Rules APIs
        app.post('/staticRules', (req: Request, res: Response) => {
            this.static_rules_controller.insert(req, res)
        })

        app.get('/staticRules/:id', (req: Request, res: Response) => {
            this.static_rules_controller.get(req, res)
        })

        app.put('/staticRules/:id', (req: Request, res: Response) => {
            this.static_rules_controller.updatefromParam(req, res)
        })

        app.delete('/staticRules/:id', (req: Request, res: Response) => {
            this.static_rules_controller.delete(req, res)
        })

        app.get('/getAllStaticRules', (req: Request, res: Response) => {
            this.static_rules_controller.getAll(req, res)
        })
      

        // Access Request APIs
        app.post('/accessRequest', (req: Request, res: Response) => {
            this.access_request_controller.insert(req, res)
        })

        app.get('/accessRequest/nextRef', (req: Request, res: Response) => {
            this.access_request_controller.getNextRefNo(req, res)
        })

        app.get('/accessRequest/:id', (req: Request, res: Response) => {
            this.access_request_controller.get(req, res)
        })

        app.put('/accessRequest/:id', (req: Request, res: Response) => {
            this.access_request_controller.updatefromParam(req, res)
        })

        app.delete('/accessRequest/:id', (req: Request, res: Response) => {
            this.access_request_controller.delete(req, res)
        })

        app.get('/getAllAccessRequest', (req: Request, res: Response) => {
            this.access_request_controller.getAll(req, res)
        })



    }


}
