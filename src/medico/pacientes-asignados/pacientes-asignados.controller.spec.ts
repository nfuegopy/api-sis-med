import { Test, TestingModule } from '@nestjs/testing';
import { PacientesAsignadosController } from './pacientes-asignados.controller';

describe('PacientesAsignadosController', () => {
  let controller: PacientesAsignadosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PacientesAsignadosController],
    }).compile();

    controller = module.get<PacientesAsignadosController>(
      PacientesAsignadosController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
