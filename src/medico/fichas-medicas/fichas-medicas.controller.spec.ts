import { Test, TestingModule } from '@nestjs/testing';
import { FichasMedicasController } from './fichas-medicas.controller';

describe('FichasMedicasController', () => {
  let controller: FichasMedicasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FichasMedicasController],
    }).compile();

    controller = module.get<FichasMedicasController>(FichasMedicasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
