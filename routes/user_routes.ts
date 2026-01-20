import { Application, Request, Response } from 'express';
import UsersCtrl from '../controllers/user';
import DepartmentsCtrl from '../controllers/department'
import AccessTypesCtrl from '../controllers/access_type'
import ServersCtrl from '../controllers/server'
import StaticRulesCtrl from '../controllers/static_rules'
import AccessRequestsCtrl from '../controllers/access_request'
import UserHistoryCtrl from '../controllers/user_history'
import { authenticateToken, authorizeRoles } from '../middleware/auth'
export class TestRoutes {
    private user_controller: UsersCtrl = new UsersCtrl();
    private department_controller: DepartmentsCtrl = new DepartmentsCtrl()
    private access_type_controller: AccessTypesCtrl = new AccessTypesCtrl()
    private server_controller: ServersCtrl = new ServersCtrl()
    private static_rules_controller: StaticRulesCtrl = new StaticRulesCtrl()
    private access_request_controller: AccessRequestsCtrl = new AccessRequestsCtrl()
    private user_history_controller: UserHistoryCtrl = new UserHistoryCtrl()

    public route(app: Application) {
        const authGuard = authenticateToken
        const adminOnly = authorizeRoles('admin')
        const adminOrUser = authorizeRoles('admin', 'user')
        // User APIs
        app.post('/user', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_controller.insert(req, res);
        });
        app.post('/createUser', (req: Request, res: Response) => {
            this.user_controller.createUser(req, res);
        });
        app.post('/login', (req: Request, res: Response) => {
            this.user_controller.login(req, res);
        });
        app.get('/user/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_controller.get(req, res);
        });

        app.get('/deleteUser/:id',authGuard,adminOnly,(req: Request, res: Response)=>{
            this.user_controller.delete(req,res);
        })

        app.put('/user/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_controller.updatefromParam(req, res)
        })

        app.get('/getAllUser', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_controller.getAll(req, res);
        });

        // Department APIs

        app.post('/department', authGuard, adminOnly, (req: Request, res: Response) => {
            this.department_controller.insert(req, res)
        })

        app.get('/department/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.department_controller.get(req, res)
        })

        app.put('/department/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.department_controller.updatefromParam(req, res)
        })

        app.delete('/department/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.department_controller.delete(req, res)
        })

        app.get('/getAllDepartment', authGuard, adminOnly, (req: Request, res: Response) => {
            this.department_controller.getAll(req, res)
        })

         app.get('/departmentNames', authGuard, adminOnly, (req: Request, res: Response) => {
            this.department_controller.listNames(req, res)
        })
     
        // Access Type APIs
        app.post('/accessType', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_type_controller.insert(req, res)
        })

        app.get('/accessType/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_type_controller.get(req, res)
        })

        app.put('/accessType/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_type_controller.updatefromParam(req, res)
        })

        app.delete('/accessType/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_type_controller.delete(req, res)
        })

        app.get('/getAllAccessType', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_type_controller.getAll(req, res)
        })

        app.get('/accessTypes', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_type_controller.accessTypes(req, res)
        })


        // Server APIs
        app.post('/server', authGuard, adminOnly, (req: Request, res: Response) => {
            this.server_controller.insert(req, res)
        })

        app.get('/server/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.server_controller.get(req, res)
        })

        app.put('/server/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.server_controller.updatefromParam(req, res)
        })

        app.delete('/server/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.server_controller.delete(req, res)
        })

        app.get('/getAllServer', authGuard, adminOnly, (req: Request, res: Response) => {
            this.server_controller.getAll(req, res)
        })

        // Static Rules APIs
        app.post('/staticRules', authGuard, adminOnly, (req: Request, res: Response) => {
            this.static_rules_controller.insert(req, res)
        })

        app.get('/staticRules/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.static_rules_controller.get(req, res)
        })

        app.put('/staticRules/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.static_rules_controller.updatefromParam(req, res)
        })

        app.delete('/staticRules/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.static_rules_controller.delete(req, res)
        })

        app.get('/getAllStaticRules', authGuard, adminOnly, (req: Request, res: Response) => {
            this.static_rules_controller.getAll(req, res)
        })
      

        // Access Request APIs
        app.post('/accessRequest', authGuard, adminOrUser, (req: Request, res: Response) => {
            this.access_request_controller.insert(req, res)
        })

        app.get('/accessRequest/nextRef', authGuard, adminOrUser, (req: Request, res: Response) => {
            this.access_request_controller.getNextRefNo(req, res)
        })

        app.get('/accessRequest/:id', authGuard, adminOrUser, (req: Request, res: Response) => {
            this.access_request_controller.get(req, res)
        })

        app.put('/accessRequest/:id', authGuard, adminOrUser, (req: Request, res: Response) => {
            this.access_request_controller.updatefromParam(req, res)
        })

        app.delete('/accessRequest/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_request_controller.delete(req, res)
        })

        app.get('/getAllAccessRequest', authGuard, adminOnly, (req: Request, res: Response) => {
            this.access_request_controller.getAll(req, res)
        })

        // User History APIs
        app.post('/userHistory/login/:jwt', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_history_controller.insert(req, res)
        })

        
        app.put('/userHistory/logout/:jwt', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_history_controller.updatefromParam(req, res)
        })

        app.get('/userHistory/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_history_controller.get(req, res)
        })

        app.put('/userHistory/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_history_controller.updatefromParam(req, res)
        })

        app.delete('/userHistory/:id', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_history_controller.delete(req, res)
        })

        app.get('/getAllUserHistory', authGuard, adminOnly, (req: Request, res: Response) => {
            this.user_history_controller.getAll(req, res)
        })



    }


}
