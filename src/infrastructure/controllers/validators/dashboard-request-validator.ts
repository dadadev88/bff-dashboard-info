import * as yup from 'yup';

export interface DashboardRequest {
  city: string;
  crypto: string;
}

export class DashboardRequestValidator {

  static async validateGetDashboard(params: DashboardRequest): Promise<DashboardRequest> {
    const schema = yup.object({
      city: yup.string()
        .required('Parametro ciudad es requerido')
        .min(3, 'Parametro ciudad debe tener al menos 3 caracteres')
        .max(10, 'Parametro ciudad debe tener como maximo 10 caracteres'),
      crypto: yup.string()
        .required('Parametro crypto es requerido')
        .min(3, 'Parametro crypto debe tener al menos 3 caracteres')
        .max(5, 'Parametro crypto debe tener como maximo 5 caracteres'),
    });

    return schema.validate(params);
  }
}