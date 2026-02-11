import { Test, TestingModule } from '@nestjs/testing';
import { FichaHistorialController } from './ficha-historial.controller';

describe('FichaHistorialController', () => {
  let controller: FichaHistorialController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FichaHistorialController],
    }).compile();

    controller = module.get<FichaHistorialController>(FichaHistorialController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
