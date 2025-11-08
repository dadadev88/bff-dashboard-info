import { Request, Response } from "express";
import { DashboardService } from "../../application/dashboard/dashboard.service";
import { type DashboardRequest, DashboardRequestValidator } from "./validators/dashboard-request-validator";
import { ValidationError } from "yup";

export default class DashboardController {

  constructor(private dashboardService: DashboardService) { }

  async getDashboard(req: Request, res: Response) {
    try {
      const { city, crypto } = await DashboardRequestValidator.validateGetDashboard(req.query as unknown as DashboardRequest);

      const response = await this.dashboardService.getDashboard(city, crypto);
      res.status(200).json(response);
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error(error);
      res.status(500).json({ error: 'Error al obtener el dashboard' });
    }
  }
}