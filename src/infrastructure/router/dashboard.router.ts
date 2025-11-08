import { Router } from 'express';
import DashboardServiceImpl from '../../application/dashboard/dashboard.service.impl';
import DashboardController from '../controllers/dashboard.controller';
import { CryptoRepositoryImpl } from '../repositories/crypto.repository.impl';
import { WeatherRepositoryImpl } from '../repositories/weather.repository.impl';

const router = Router();

const weatherRepository = new WeatherRepositoryImpl();
const cryptoRepository = new CryptoRepositoryImpl();

const service = new DashboardServiceImpl(weatherRepository, cryptoRepository);
const controller = new DashboardController(service);

router.get('', (req, res) => controller.getDashboard(req, res));

export default router;
