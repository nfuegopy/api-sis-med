import { Test, TestingModule } from '@nestjs/testing';
import { PacientesAsignadosService } from './pacientes-asignados.service';

describe('PacientesAsignadosService', () => {
  let service: PacientesAsignadosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PacientesAsignadosService],
    }).compile();

    service = module.get<PacientesAsignadosService>(PacientesAsignadosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
